import { useEffect, useRef, useState } from 'react'
import { ease } from '../timeline'
import { dragPose, landing, spring } from './motion'
import type { Medal } from './catalog'
import type { MedalRenderer } from './render'

type Drag = {
  id: number; x: number; y: number; start: number
  lastX: number; lastTime: number; velocity: number; moved: boolean
}

export function useMedal(medal: Medal) {
  const button = useRef<HTMLButtonElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<MedalRenderer | null>(null)
  const [near, setNear] = useState(false)
  const interacted = useRef(false)

  useEffect(() => {
    const node = button.current!
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setNear(true)
        observer.disconnect()
      }
    }, { rootMargin: '360px 0px' })
    observer.observe(node)
    return () => {
      observer.disconnect()
      renderer.current?.dispose()
      renderer.current = null
    }
  }, [])

  useEffect(() => {
    if (!near) return
    const control = button.current!
    const surface = canvas.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const controller = new AbortController()
    const { signal } = controller
    let ready = false, visible = false, suppressClick = false
    let frame = 0, lastFrame = 0, dirty = true
    let yaw = 0, pitch = 0, roll = 0
    let drag: Drag | undefined
    let spin: { from: number; to: number; pitch: number; start: number } | undefined

    function draw(time: number) {
      frame = 0
      if (!visible) return
      const animateMist = ready && medal.tier === 4 && !motion.matches
      if (spin) {
        const t = motion.matches ? 1 : (time - spin.start) / 780
        const f = spring(t)
        yaw = spin.from + (spin.to - spin.from) * f
        pitch = spin.pitch * (1 - f)
        if (t >= 1) spin = undefined
        dirty = true
      }
      if (dirty || (animateMist && time - lastFrame >= 40)) {
        lastFrame = time
        dirty = false
        if (ready) {
          renderer.current?.draw(yaw, pitch, roll, motion.matches ? 0 : time / 1000)
          surface.hidden = false
        } else {
          control.style.setProperty('--yaw', yaw + 'deg')
          control.style.setProperty('--pitch', pitch + 'deg')
        }
      }
      if (spin || animateMist) frame = requestAnimationFrame(draw)
    }
    function repaint() {
      dirty = true
      if (visible && !frame) frame = requestAnimationFrame(draw)
    }
    function present() {
      if (interacted.current || !visible) return
      const bounds = control.getBoundingClientRect()
      const pass = (bounds.top + bounds.height / 2) / window.innerHeight
      const enter = motion.matches ? 1 : ease(1.25, .62, pass)
      yaw = motion.matches ? 0 : -245 * (1 - enter) + (pass - .48) * -42
      roll = 9 * (1 - enter)
      pitch = motion.matches ? 0 : -5
      repaint()
    }
    const inView = new IntersectionObserver(([item]) => {
      visible = item.isIntersecting
      present()
      repaint()
    })
    inView.observe(control)
    function resize() {
      const size = Math.min(960, Math.round(control.clientWidth * Math.max(1.5, devicePixelRatio)))
      if (size && size !== surface.width) surface.width = surface.height = size
      present()
      repaint()
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(control)
    const preferences = () => { present(); repaint() }
    window.addEventListener('scroll', present, { passive: true, signal })
    motion.addEventListener('change', preferences, { signal })

    async function load() {
      const { createRenderer } = await import('./render')
      if (signal.aborted) return
      const gpu = renderer.current ??= createRenderer(surface)
      if (!gpu || !await gpu.set(medal.id, medal.tier, medal.family, signal) || signal.aborted) return
      ready = true
      repaint()
    }
    function fallback() {
      if (signal.aborted) return
      ready = false
      surface.hidden = true
      repaint()
    }
    surface.hidden = true
    control.style.removeProperty('--yaw')
    control.style.removeProperty('--pitch')
    surface.addEventListener('webglcontextlost', fallback, { signal })
    load().catch(fallback)

    function settle(to: number) {
      interacted.current = true
      roll = 0
      spin = { from: yaw, pitch, to, start: performance.now() }
      repaint()
    }
    control.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary) return
      control.setPointerCapture(event.pointerId)
      spin = undefined
      suppressClick = false
      drag = {
        id: event.pointerId, x: event.clientX, y: event.clientY, start: yaw,
        lastX: event.clientX, lastTime: event.timeStamp, velocity: 0, moved: false,
      }
    }, { signal })
    control.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y
      if (!drag.moved && Math.hypot(dx, dy) < 5) return
      drag.moved = interacted.current = true
      drag.velocity = (event.clientX - drag.lastX) / Math.max(5, event.timeStamp - drag.lastTime)
      drag.lastX = event.clientX
      drag.lastTime = event.timeStamp
      const pose = dragPose(drag.start, dx, dy)
      yaw = pose.yaw
      pitch = pose.pitch
      roll = 0
      repaint()
    }, { signal })
    function release(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.id) return
      const { moved, start, velocity, lastTime, lastX, x } = drag
      drag = undefined
      if (!moved) return
      suppressClick = true
      settle(landing(start, lastX - x, event.timeStamp - lastTime < 90 ? velocity : 0))
    }
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
      control.addEventListener(type, release, { signal })
    }
    control.addEventListener('click', event => {
      if (!suppressClick || event.detail === 0) settle((Math.round(yaw / 180) + 1) * 180)
      suppressClick = false
    }, { signal })
    control.addEventListener('keydown', event => {
      if (event.key === 'Home') settle(360 * Math.round(yaw / 360))
      else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        interacted.current = true
        spin = undefined
        pitch += event.key === 'ArrowUp' ? -10 : 10
        repaint()
      }
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        interacted.current = true
        spin = undefined
        yaw += event.key === 'ArrowRight' ? 10 : -10
        repaint()
      } else return
      event.preventDefault()
    }, { signal })

    return () => {
      controller.abort()
      resizeObserver.disconnect()
      inView.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [medal, near])

  return { button, canvas, near }
}
