import { useLayoutEffect } from 'react'
import { clamp, ease } from './timeline'

// One read pass for visible scenes and a write pass for their local CSS props.
// Native scrolling remains in charge of the frame, including in reverse.
export function useScenes() {
  useLayoutEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-scene]')
    const visible = new Set<HTMLElement>()
    const quiet = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function measure() {
      frame = 0
      const h = window.innerHeight
      const positions = Array.from(visible, node => {
        const { top, height } = node.getBoundingClientRect()
        const run = h - top
        return {
          node,
          enter: ease(0, Math.min(h * .68, height * .9), run),
          travel: clamp(run / (h + height)) - .5,
        }
      })
      for (const { node, enter, travel } of positions) {
        node.style.setProperty('--enter', String(enter))
        node.style.setProperty('--travel', String(travel))
      }
    }
    function schedule() {
      if (visible.size && !frame) frame = requestAnimationFrame(measure)
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const node = entry.target as HTMLElement
        if (entry.isIntersecting && !quiet.matches) visible.add(node)
        else visible.delete(node)
      }
      schedule()
    }, { rootMargin: '100px 0px' })
    function setup() {
      observer.disconnect()
      visible.clear()
      for (const node of nodes) {
        node.style.removeProperty('--enter')
        node.style.removeProperty('--travel')
        if (!quiet.matches) observer.observe(node)
      }
    }
    setup()
    quiet.addEventListener('change', setup)
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      quiet.removeEventListener('change', setup)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
    }
  }, [])
}
