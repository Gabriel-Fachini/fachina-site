import { href } from '../config'
import { ease } from './timeline'
import tunnelFragment from './tunnelFragment.glsl?raw'
import { loadBrush } from './brush'
import { contentsAt, orbit, pictures } from './orbit'
import globeFragment from './globeFragment.glsl?raw'
import photoVertex from './photoVertex.glsl?raw'
import photoFragment from './photoFragment.glsl?raw'

const globeVertex = `#version 300 es
out vec2 q;
void main() {
  vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2. - 1.;
  q = p * 1.18;
  gl_Position = vec4(p, 0., 1.);
}`

function program(gl: WebGL2RenderingContext, vertex: string, fragment: string, signal: AbortSignal) {
  const p = gl.createProgram()!
  signal.addEventListener('abort', () => gl.deleteProgram(p), { once: true })
  for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, code)
    gl.compileShader(s)
    gl.attachShader(p, s)
    gl.deleteShader(s)
  }
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) || 'WebGL')
  return p
}

// Like MemoryGlobe.metal, first draw the contents to a square with depth.
// Only this texture passes through the glass. There is no second scene behind it.
export async function makeGlobe(canvas: HTMLCanvasElement, signal: AbortSignal, invalidate: () => void) {
  const gl = canvas.getContext('webgl2', { depth: false, antialias: false, alpha: false })
  if (!gl) return
  const brush = await loadBrush(gl, signal)
  if (!brush || signal.aborted) return
  const wall = program(gl, globeVertex, tunnelFragment, signal)
  const lens = gl.getUniformLocation(wall, 'lens')
  const glass = program(gl, globeVertex, globeFragment, signal)
  const cards = program(gl, photoVertex, photoFragment, signal)
  const progress = gl.getUniformLocation(glass, 'progress')
  const tilt = gl.getUniformLocation(glass, 'tilt')
  const pose = gl.getUniformLocation(cards, 'pose')
  const angles = gl.getUniformLocation(cards, 'rotation')
  const crop = gl.getUniformLocation(cards, 'crop')
  const blur = gl.getUniformLocation(cards, 'blur')

  const fbo = gl.createFramebuffer()
  const depth = gl.createRenderbuffer()
  if (!depth || !fbo) return
  signal.addEventListener('abort', () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.deleteFramebuffer(fbo)
    gl.deleteRenderbuffer(depth)
  }, { once: true })

  const texture = () => {
    const tex = gl.createTexture()!
    signal.addEventListener('abort', () => gl.deleteTexture(tex), { once: true })
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return tex
  }

  const inside = texture()
  const side = canvas.width
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, side, side, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
  gl.bindRenderbuffer(gl.RENDERBUFFER, depth)
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, side, side)
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, inside, 0)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth)
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)

  const photos: { texture: WebGLTexture; ratio: number }[] = []
  const sources = [...pictures, 'tunnel']
  let loading = false
  let loaded = 0
  const preload = () => {
    loading = true
    sources.forEach((id, index) => {
      const image = new Image()
      image.onload = () => {
        if (signal.aborted) return
        photos[index] = { texture: texture(), ratio: image.width / image.height * 1.18 }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        if (++loaded === sources.length) invalidate()
      }
      image.src = href('/story/' + id + '.webp')
    })
  }
  return (time: number, dx: number, dy: number) => {
    if (signal.aborted || gl.isContextLost()) return
    if (!loading && time > .04) preload()
    // Returning from the swipe on a cold cache must never show an empty shell.
    if (time > .89 && time < 2.93 && loaded !== sources.length) return false
    const scene = contentsAt(time, dx)
    gl.viewport(0, 0, side, side)
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.disable(gl.DEPTH_TEST)
    const visible = ease(.53, 1.12, time) * (1 - ease(2.28, 2.78, time))
    if (visible && loaded === sources.length) {
      gl.useProgram(wall)
      gl.bindTexture(gl.TEXTURE_2D, photos[pictures.length].texture)
      gl.uniform3f(lens, visible, (time - 1.72) * .59, .62 + .38 * scene.shift + .45 * ease(1.74, 2.8, time))
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    brush(scene.brush)
    gl.disable(gl.DEPTH_TEST)
    if (time > .75 && time < 2.93 && loaded === sources.length) {
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
      gl.useProgram(cards)
      for (let index = pictures.length - 1; index >= 0; index--) {
        const { texture, ratio } = photos[index]
        const card = index === 0 ? scene.dog : orbit(time, index)
        if (card.width < .014) continue
        gl.uniform1f(blur, card.blur)
        gl.bindTexture(gl.TEXTURE_2D, texture)
        gl.uniform2f(crop, Math.min(1, 1 / ratio), Math.min(1, ratio))
        gl.uniform3f(pose, card.x, card.y, card.width)
        gl.uniform2f(angles, card.roll, card.yaw)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
      gl.disable(gl.BLEND)
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.useProgram(glass)
    gl.bindTexture(gl.TEXTURE_2D, inside)
    gl.uniform1f(progress, scene.shift)
    gl.uniform2f(tilt, dx + .23 * Math.sin(time * 3), dy + .14 * Math.sin(time * 2))
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    return true
  }
}
