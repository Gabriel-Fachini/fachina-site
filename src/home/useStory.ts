import { useLayoutEffect, useState } from 'react'
import { beats, clamp, ease, storyAt } from './timeline'
import { cameraAt } from './camera'

const quiet = matchMedia('(prefers-reduced-motion: reduce)')
const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
const constrained = connection?.saveData || /2g/.test(connection?.effectiveType ?? '')
const shouldSimplify = () => quiet.matches || !!constrained
const root = document.querySelector<HTMLElement>('.opening')!
const intro = root.querySelector<HTMLElement>('.intro')!
const down = root.querySelector<HTMLAnchorElement>('.down')!
const orb = root.querySelector<HTMLElement>('.orb')!
const copy = root.querySelector<HTMLElement>('.promise')!

const space = orb.parentElement!
const stage = root.querySelector<HTMLElement>('.stage')!
function frameSize() {
  const frame = stage.getBoundingClientRect()
  const slot = space.getBoundingClientRect()
  const heading = document.querySelector<HTMLElement>('#question')!
  return {
    width: frame.width, height: frame.height, side: orb.offsetWidth,
    x: slot.left - frame.left + slot.width / 2,
    y: slot.top - frame.top + slot.height / 2,
    headingBottom: heading.offsetTop + heading.offsetHeight, introTop: intro.offsetTop,
  }
}

function updateIntro(time: number, frame: ReturnType<typeof frameSize>) {
  const pose = storyAt(time)
  intro.style.visibility = pose.bubble ? 'visible' : 'hidden'
  intro.inert = pose.title < .35
  copy.style.opacity = String(pose.title)
  copy.style.transform = 'scale(' + (.95 + .05 * pose.title) + ')'
  down.style.opacity = String(.88 * pose.title)
  orb.style.opacity = String(pose.bubble)
  const mask = ease(.83, 1.1, time)
  const edge = (frame.headingBottom - frame.introTop + 3) * mask
  intro.style.maskImage = mask ? 'linear-gradient(transparent ' + edge + 'px, black ' + (edge + 42) + 'px)' : ''
  const { x, y, size, land } = cameraAt(time, frame)
  const tx = 'calc(' + (x * (1 - land) - frame.x) + 'px + var(--px,50vw) * ' + land + ')'
  const ty = 'calc(' + (y * (1 - land) - frame.y) + 'px + var(--py,50svh) * ' + land + ')'
  const scale = size / Math.max(1, frame.side) * (1 - .14 * land)
  orb.style.transform = 'translate3d(' + tx + ',' + ty + ',0) scale(' + scale + ')'
  // Browsers without WebGL show the stills one at a time.
  orb.style.setProperty('--first', String(time < .89 ? 1 - .8 * ease(.72, .89, time) : 0))
  orb.style.setProperty('--second', String(time >= .89 && time < 2.93 ? .2 + .8 * ease(.89, 1.08, time) : 0))
}

export function useStory() {
  const [simple, setSimple] = useState(shouldSimplify)
  const [time, setTime] = useState(0)
  const [ready, setReady] = useState(0)

  useLayoutEffect(() => {
    const change = () => setSimple(shouldSimplify())
    quiet.addEventListener('change', change)
    return () => quiet.removeEventListener('change', change)
  }, [])

  useLayoutEffect(() => {
    root.classList.toggle('simple', simple)
    root.classList.toggle('motion', !simple)
    down.href = simple ? '#simple-gallery' : '#como-funciona'
    down.hidden = false
    if (simple) {
      updateIntro(0, frameSize())
      return
    }

    const measure = root.querySelector<HTMLElement>('.scroll-marker')!
    let frame = frameSize()
    let distance = 0
    let last = -1
    let raf = 0
    const draw = () => {
      raf = 0
      const now = clamp(-root.getBoundingClientRect().top / distance) * beats.end
      if (last === now) return
      last = now
      if (now < 3.42 || intro.style.visibility !== 'hidden') updateIntro(now, frame)
      setTime(now)
      if (now > 0) setReady(previous => Math.max(previous, now > 4.7 ? 3 : now > 1.1 ? 2 : 1))
    }
    const scroll = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const resize = () => {
      frame = frameSize()
      last = -1
      const unit = Math.max(420, measure.offsetHeight)
      distance = unit * beats.end
      root.style.setProperty('--run', distance + 'px')
      root.style.setProperty('--gallery-at', unit * beats.gallery + 'px')
      root.style.setProperty('--deck-at', unit * beats.deck + 'px')
      draw()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(measure)
    observer.observe(stage)
    observer.observe(space)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('pageshow', resize)
    document.addEventListener('visibilitychange', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('pageshow', resize)
      document.removeEventListener('visibilitychange', resize)
      observer.disconnect()
    }
  }, [simple])

  return { time: simple ? 0 : time, simple, ready }
}
