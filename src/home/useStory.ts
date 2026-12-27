import { useLayoutEffect, useState } from 'react'
import { beats, clamp, demoHeight, storyAt } from './timeline'
import { loadBrush, type BrushPose } from './brush'

const quiet = matchMedia('(prefers-reduced-motion: reduce)')
const network = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection

// Only redraw the brush while its pose changes. CSS handles the flight of the
// surrounding prints. The transparent onboarding image stays until the first draw.
function brushRenderer(signal: AbortSignal) {
  const canvas = document.querySelector<HTMLCanvasElement>('.brush canvas')!
  const handle = canvas.parentElement!
  let draw: ((pose: BrushPose) => void) | null = null
  let last: BrushPose
  const paint = () => {
    if (!draw || !last || signal.aborted || !gl || gl.isContextLost()) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    draw(last)
    handle.classList.add('rendered')
  }
  const gl = network?.saveData ? null : canvas.getContext('webgl2', { antialias: true, alpha: true })
  if (gl) {
    const reset = () => handle.classList.remove('rendered')
    canvas.addEventListener('webglcontextlost', reset, { signal })
    signal.addEventListener('abort', reset, { once: true })
    loadBrush(gl, signal).then(fn => { draw = fn; paint() }).catch(reset)
  }
  return (sweep: number, x: number, y: number) => {
    const flex = Math.sin(Math.PI * sweep)
    last = {
      frame: 1, x: .535, y: .483, size: .89,
      yaw: -.28 + .87 * x + 5.75 * sweep,
      roll: -.43 - .18 * x + .22 * flex,
      pitch: -.15 + .36 * y,
      bend: -.018 - .19 * flex, twist: .27 * flex,
    }
    paint()
  }
}

export function useStory() {
  const [simple, setSimple] = useState(quiet.matches)
  const [progress, setProgress] = useState(0)
  useLayoutEffect(() => {
    const update = () => setSimple(quiet.matches)
    quiet.addEventListener('change', update)
    return () => quiet.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const opening = document.querySelector<HTMLElement>('.opening')!
    const stage = opening.querySelector<HTMLElement>('.stage')!
    const bar = document.querySelector<HTMLElement>('.bar')!
    const studio = opening.querySelector<HTMLElement>('.studio')!
    const track = opening.querySelector<HTMLElement>('.marker')!
    const device = opening.querySelector<HTMLElement>('.device')!
    const promise = opening.querySelector<HTMLElement>('.promise')!
    const hints = opening.querySelector<HTMLElement>('#guide')!
    const down = opening.querySelector<HTMLElement>('.down')!
    const controller = new AbortController()
    const signal = controller.signal
    const render = simple ? null : brushRenderer(signal)
    let frame = 0
    let height = 1, dx = 0, dy = 0, scale = 1
    let x = 0, y = 0, targetX = 0, targetY = 0
    const style = opening.style
    opening.classList.toggle('simple', simple)
    function measure() {
      const bounds = studio.getBoundingClientRect()
      // Browser bars may change the visible frame, never the scroll timeline.
      height = track.offsetHeight
      const visible = stage.offsetHeight
      const w = stage.clientWidth
      const top = bar.offsetHeight
      const stacked = studio.offsetLeft === 0
      dx = w / 2 - (bounds.left + bounds.width / 2)
      dy = top + (visible - top) * (stacked ? .47 : .456) - (studio.offsetTop + bounds.height / 2)
      scale = demoHeight(w, visible, top, stacked) / Math.max(1, device.offsetHeight)
      style.setProperty('--landing', (simple ? visible : beats.landing * height) + 'px')
      style.setProperty('--track', (simple ? 0 : beats.end) * height + 'px')
      schedule()
    }
    function paint() {
      frame = 0
      const t = simple ? 0 : window.scrollY / height
      const { hero, fan, guide, dock, progress } = storyAt(t)
      bar.classList.toggle('scrolled', window.scrollY > 12)
      promise.inert = down.inert = hero < .1
      hints.inert = guide < .5
      for (const [name, value] of Object.entries({ hero, fan, guide, dock })) {
        style.setProperty('--' + name, String(value))
      }
      style.setProperty('--shift-x', dx * dock + 'px')
      style.setProperty('--shift-y', dy * dock + 'px')
      style.setProperty('--zoom', String(1 + (scale - 1) * dock))
      setProgress(progress)
      if (fan > 0 && render) {
        x += (targetX - x) * .14
        y += (targetY - y) * .14
        style.setProperty('--mx', String(x))
        style.setProperty('--my', String(y))
        render(1 - fan, x, y)
        if (Math.max(Math.abs(x - targetX), Math.abs(y - targetY)) > .002) schedule()
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(studio)
    observer.observe(track)
    observer.observe(stage)
    if (!simple && matchMedia('(hover:hover)').matches) {
      stage.addEventListener('pointermove', event => {
        if (event.buttons || event.pointerType !== 'mouse' || window.scrollY > height * .55) return
        targetX = clamp(event.clientX / window.innerWidth) * 2 - 1
        targetY = clamp(event.clientY / height) * 2 - 1
        schedule()
      }, { signal })
      stage.addEventListener('pointerleave', () => { targetX = targetY = 0; schedule() }, { signal })
    }
    window.addEventListener('scroll', schedule, { passive: true, signal })
    measure()
    return () => {
      observer.disconnect()
      controller.abort()
      cancelAnimationFrame(frame)
    }
  }, [simple])
  return { progress, simple }
}
