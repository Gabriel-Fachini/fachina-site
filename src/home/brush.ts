import { href } from '../config'
import vertex from './brushVertex.glsl?raw'
import fragment from './brushFragment.glsl?raw'

// Packed mesh from the Fachina completion prototype: design/revisao-conclusao/src/arte/pincel.py.
const vertexBytes = 7326 * 16
const indexCount = 43920

export type BrushPose = {
  frame: number
  x: number
  y: number
  size: number
  yaw: number
  pitch: number
  roll: number
  bend: number
  twist: number
}

function rotation(yaw: number, pitch: number, roll: number) {
  const [cx, sx, cy, sy, cz, sz] = [pitch, yaw, roll].flatMap(angle => [Math.cos(angle), Math.sin(angle)])
  return [
    cz*cy - sz*sx*sy, sz*cy + cz*sx*sy, -cx*sy,
    -sz*cx, cz*cx, sx,
    cz*sy + sz*sx*cy, sz*sy - cz*sx*cy, cx*cy,
  ]
}

function attach(gl: WebGL2RenderingContext, program: WebGLProgram, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  gl.attachShader(program, shader)
  gl.deleteShader(shader) // Released when the program is deleted.
}

/** Render into the caller's square target. Coordinates start at top left,
 * size is tip to handle and the brush pivots about its ferrule. Angles in radians. */
export async function loadBrush(
  gl: WebGL2RenderingContext,
  signal: AbortSignal,
): Promise<((pose: BrushPose) => void) | null> {
  return prepareBrush(gl, signal, false)
}

async function prepareBrush(gl: WebGL2RenderingContext, signal: AbortSignal, anchorTips: boolean) {
  if (signal.aborted || typeof DecompressionStream === 'undefined') return null
  let mesh: ArrayBuffer
  try {
    const result = await fetch(href('/story/brush-mesh.bin'), { signal })
    if (!result.ok || !result.body) return null
    mesh = await new Response(result.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  } catch {
    return null
  }
  if (signal.aborted || gl.isContextLost() || mesh.byteLength !== vertexBytes + indexCount * 2) return null

  const program = gl.createProgram()
  const vao = gl.createVertexArray()
  const vertices = gl.createBuffer()
  const indices = gl.createBuffer()
  const release = () => {
    gl.useProgram(null)
    gl.bindVertexArray(null)
    gl.deleteVertexArray(vao)
    gl.deleteBuffer(vertices)
    gl.deleteBuffer(indices)
    gl.deleteProgram(program)
  }
  if (!program || !vao || !vertices || !indices) {
    release()
    return null
  }
  attach(gl, program, gl.VERTEX_SHADER, vertex)
  attach(gl, program, gl.FRAGMENT_SHADER, fragment)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    release()
    return null
  }

  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(mesh, 0, vertexBytes), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh, vertexBytes), gl.STATIC_DRAW)
  gl.vertexAttribPointer(0, 3, gl.SHORT, false, 16, 0)
  gl.vertexAttribPointer(1, 3, gl.BYTE, true, 16, 6)
  gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 16, 9)
  gl.vertexAttribPointer(3, 1, gl.UNSIGNED_BYTE, false, 16, 13)
  for (let i = 0; i < 4; i++) gl.enableVertexAttribArray(i)
  gl.bindVertexArray(null)
  gl.bindBuffer(gl.ARRAY_BUFFER, null)
  const frame = gl.getUniformLocation(program, 'frame')
  const placement = gl.getUniformLocation(program, 'placement')
  const turn = gl.getUniformLocation(program, 'turn')
  const bend = gl.getUniformLocation(program, 'bend')
  const tips = gl.getUniformLocation(program, 'anchorTips')
  signal.addEventListener('abort', release, { once: true })

  return (pose: BrushPose, height = pose.frame) => {
    if (signal.aborted || gl.isContextLost() || pose.size <= 0) return
    gl.useProgram(program)
    gl.bindVertexArray(vao)
    gl.enable(gl.DEPTH_TEST)
    gl.depthFunc(gl.LESS)
    gl.depthMask(true)
    gl.disable(gl.CULL_FACE)
    gl.uniform1i(tips, anchorTips ? 1 : 0)
    gl.uniform2f(frame, pose.frame, height)
    gl.uniform3f(placement, pose.x, pose.y, pose.size / 1.811)
    gl.uniformMatrix3fv(turn, false, rotation(pose.yaw, pose.pitch, pose.roll))
    gl.uniform2f(bend, pose.bend, pose.twist)
    gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0)
    gl.bindVertexArray(null)
  }
}

/** The sweep keeps the center of the bristle tips on the wipe as the handle tilts. */
export async function makeBrush(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
): Promise<((p: number) => void) | null> {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, depth: true })
  if (!gl) return null
  const draw = await prepareBrush(gl, signal, true)
  if (!draw) return null

  return (p) => {
    if (signal.aborted || gl.isContextLost()) return
    const { width, height } = canvas
    gl.viewport(0, 0, width, height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    if (p <= 0 || p >= 1) return
    const pressure = Math.sin(Math.PI * p)
    draw({
      frame: width,
      x: width * (1.5 - 2*p),
      y: height * .59,
      size: .76 * Math.min(height, width * 1.65),
      yaw: .48 - p,
      pitch: -.14,
      roll: -.08 - .28 * pressure,
      bend: .08 + .27 * pressure,
      twist: .22 * pressure,
    }, height)
  }
}
