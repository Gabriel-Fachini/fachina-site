import { href } from '../../config'
import medalVertex from './medalVertex.glsl?raw'
import medalFragment from './medalFragment.glsl?raw'
import glintsVertex from './glintsVertex.glsl?raw'
import glintsFragment from './glintsFragment.glsl?raw'
import mistVertex from './mistVertex.glsl?raw'
import mistFragment from './mistFragment.glsl?raw'

export type MedalRenderer = {
  set(id: string, tier: number, family: number, signal: AbortSignal): Promise<boolean>
  draw(yaw: number, pitch: number, roll: number, time: number): void
  dispose(): void
}

// Same FAM1 layout as MedalMesh.swift and design/conquistas/src/ios.py.
// Fetch just the selected mesh. The site never needs a user-specific engraving.
async function mesh(id: string, signal: AbortSignal) {
  const response = await fetch(href('/story/medals/' + id + '.fmedal'), { signal })
  if (!response.ok) return
  const bytes = await response.arrayBuffer()
  if (signal.aborted || bytes.byteLength <= 12) return
  const header = new DataView(bytes)
  if (header.getUint32(0) !== 0x46414d31) return
  const vertices = header.getUint32(4, true)
  const indices = header.getUint32(8, true)
  if (!vertices || vertices > 65535 || !indices || indices > 600000 || indices % 3) return
  const triangles = 384 + vertices * 10
  const mask = triangles + indices * 2
  const stream = new Blob([new Uint8Array(bytes, 12)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  const data = await new Response(stream).arrayBuffer()
  if (data.byteLength !== mask + 512 * 512) return
  return {
    colors: new Float32Array(data, 0, 64),
    lights: new Float32Array(data, 256, 32),
    vertices: new Uint8Array(data, 384, vertices * 10),
    indices: new Uint16Array(data, triangles, indices),
    occlusion: new Uint8Array(data, mask),
  }
}

function orientation(x: number, y: number, z: number) {
  const cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z)
  return [
    cz*cy - sz*sx*sy, sz*cy + cz*sx*sy, -cx*sy,
    -sz*cx, cz*cx, sx,
    cz*sy + sz*sx*cy, sz*sy - cz*sx*cy, cx*cy,
  ]
}

// Shaders from Fachina's own metal.js, brilhos.js and nevoa.js artwork.
export function createRenderer(canvas: HTMLCanvasElement): MedalRenderer | null {
  if (typeof DecompressionStream === 'undefined') return null
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, depth: true })
  if (!context || context.isContextLost()) return null
  const gl = context

  const buffers: WebGLBuffer[] = []
  const textures: WebGLTexture[] = []
  const programs: WebGLProgram[] = []
  const vao = gl.createVertexArray()
  let framebuffer: WebGLFramebuffer | null = null
  let disposed = false, request = 0
  function dispose() {
    if (disposed) return
    disposed = true
    gl.useProgram(null)
    gl.bindVertexArray(null)
    gl.deleteVertexArray(vao)
    gl.deleteFramebuffer(framebuffer)
    for (const buffer of buffers) gl.deleteBuffer(buffer)
    for (const texture of textures) gl.deleteTexture(texture)
    for (const program of programs) gl.deleteProgram(program)
  }
  function program(vertex: string, fragment: string) {
    const result = gl.createProgram()
    if (!result) throw Error('WebGL program')
    programs.push(result)
    for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)
      if (!shader) throw Error('WebGL shader')
      gl.shaderSource(shader, code)
      gl.compileShader(shader)
      gl.attachShader(result, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(result)
    if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(result) ?? 'WebGL link')
    return result
  }
  function buffer(target: number) {
    const item = gl.createBuffer()
    if (!item) throw Error('WebGL buffer')
    buffers.push(item)
    gl.bindBuffer(target, item)
  }
  function texture(slot: number, volume = false) {
    const item = gl.createTexture()
    if (!item) throw Error('WebGL texture')
    textures.push(item)
    const target = volume ? gl.TEXTURE_3D : gl.TEXTURE_2D
    gl.activeTexture(gl.TEXTURE0 + slot)
    gl.bindTexture(target, item)
    gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    if (!volume) {
      gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    }
    return item
  }

  // The haze is soft and moves slowly. Sample it at low resolution and
  // composite behind the metal, keeping the geometry and glints full resolution.
  function makeMist() {
    const size = 256
    const vapor = program(mistVertex, mistFragment)
    const state = gl.getUniformLocation(vapor, 'state')
    const style = gl.getUniformLocation(vapor, 'family')
    const blit = program(mistVertex, `#version 300 es
      precision highp float;
      uniform sampler2D layer;
      in vec2 plane;
      out vec4 fog;
      void main(){fog=texture(layer,plane/3.348+.5);}`)
    gl.useProgram(blit)
    gl.uniform1i(gl.getUniformLocation(blit, 'layer'), 2)
    texture(0, true)
    const random = new Uint8Array(48 ** 3)
    let seed = 2867
    for (let i = 0; i < random.length; i++) {
      seed = (seed * 16807) % 2147483647
      random[i] = seed >>> 23
    }
    gl.texImage3D(gl.TEXTURE_3D, 0, gl.R8, 48, 48, 48, 0, gl.RED, gl.UNSIGNED_BYTE, random)
    const surface = texture(2)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    framebuffer = gl.createFramebuffer()
    if (!framebuffer) throw Error('WebGL framebuffer')
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, surface, 0)
    const ready = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    if (!ready) throw Error('WebGL haze')
    let last = -1, previousFamily = -1
    return (time: number, yaw: number, pitch: number, family: number) => {
      gl.disable(gl.DEPTH_TEST)
      if (Math.abs(time - last) >= .04 || family !== previousFamily) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
        gl.viewport(0, 0, size, size)
        gl.useProgram(vapor)
        gl.uniform3f(state, time, Math.sin(yaw), Math.sin(pitch))
        gl.uniform1i(style, family)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.viewport(0, 0, canvas.width, canvas.height)
        last = time
        previousFamily = family
      }
      gl.useProgram(blit)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      gl.enable(gl.DEPTH_TEST)
    }
  }

  try {
    if (!vao) throw Error('WebGL vertex array')
    const metal = program(medalVertex, medalFragment)
    const glints = program(glintsVertex, glintsFragment)
    const rotation = gl.getUniformLocation(metal, 'rotation')
    const pose = gl.getUniformLocation(glints, 'pose')
    let mist: ReturnType<typeof makeMist> | undefined
    let count = 0, level = 0, series = 0
    gl.clearColor(0, 0, 0, 0)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.CULL_FACE)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.bindVertexArray(vao)
    buffer(gl.ARRAY_BUFFER)
    buffer(gl.ELEMENT_ARRAY_BUFFER)
    gl.vertexAttribPointer(0, 3, gl.SHORT, false, 10, 0)
    gl.vertexAttribPointer(1, 3, gl.BYTE, false, 10, 6)
    gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, false, 10, 9)
    for (let i = 0; i < 3; i++) gl.enableVertexAttribArray(i)
    texture(0)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    texture(1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.useProgram(metal)
    gl.uniform1i(gl.getUniformLocation(metal, 'brush'), 1)
    const brush = new Image()
    brush.src = href('/story/medals/brush.png')
    const stamp = brush.decode().then(() => {
      if (disposed || gl.isContextLost()) return
      gl.activeTexture(gl.TEXTURE1)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, brush)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    }).catch(() => {}) // An unavailable engraving still leaves a usable medal.
    return {
      async set(id, tier, family, signal) {
        const key = ++request
        if (signal.aborted || disposed) return false
        try {
          const [model] = await Promise.all([mesh(id, signal), stamp])
          if (!model || disposed || key !== request || signal.aborted || gl.isContextLost()) return false
          if (tier === 4 && !mist) mist = makeMist()
          gl.bufferData(gl.ARRAY_BUFFER, model.vertices, gl.STATIC_DRAW)
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, model.indices, gl.STATIC_DRAW)
          gl.activeTexture(gl.TEXTURE0)
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 512, 512, 0, gl.RED, gl.UNSIGNED_BYTE, model.occlusion)
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.useProgram(metal)
          gl.uniform4fv(gl.getUniformLocation(metal, 'paint[0]'), model.colors)
          gl.uniform1i(gl.getUniformLocation(metal, 'tier'), tier)
          gl.uniform1i(gl.getUniformLocation(metal, 'family'), family)
          gl.useProgram(glints)
          gl.uniform4fv(gl.getUniformLocation(glints, 'marks[0]'), model.lights)
          count = model.indices.length
          level = tier
          series = family
          return true
        } catch {
          return false
        }
      },
      draw(yaw, pitch, roll, time) {
        if (disposed || !count || gl.isContextLost()) return
        const rad = Math.PI / 180
        const matrix = orientation(pitch * rad, yaw * rad, roll * rad)
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        if (level === 4) mist?.(time, yaw * rad, pitch * rad, series)
        gl.useProgram(metal)
        gl.uniformMatrix3fv(rotation, false, matrix)
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0)
        if (level < 3) return
        gl.useProgram(glints)
        gl.uniformMatrix3fv(pose, false, matrix)
        gl.disable(gl.DEPTH_TEST)
        gl.enable(gl.BLEND)
        gl.drawArrays(gl.TRIANGLES, 0, 8 * 6)
        gl.disable(gl.BLEND)
        gl.enable(gl.DEPTH_TEST)
      },
      dispose,
    }
  } catch {
    dispose()
    return null
  }
}
