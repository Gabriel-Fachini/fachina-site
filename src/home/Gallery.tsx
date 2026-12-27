import { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { href } from '../config'
import { NearImage } from './NearImage'
import { ease, storyAt } from './timeline'

const orb = document.querySelector<HTMLElement>('.orb')!

function Globe({ time }: { time: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const at = useRef(0)
  const redraw = useRef<() => void>(() => {})
  useLayoutEffect(() => {
    at.current = time
    redraw.current()
  }, [time])

  useLayoutEffect(() => {
    const node = canvas.current!
    const abort = new AbortController()
    const { signal } = abort
    let raf = 0, dx = 0, dy = 0, targetX = 0, targetY = 0
    const stop = () => {
      abort.abort()
      orb.classList.remove('rendered')
      cancelAnimationFrame(raf)
      redraw.current = () => {}
    }
    const size = Math.max(orb.offsetWidth, Math.min(innerWidth, innerHeight * .8))
    const pixels = Math.round(size * Math.min(devicePixelRatio, 2.4))
    node.width = node.height = Math.min(1152, Math.max(640, pixels))
    node.addEventListener('webglcontextlost', stop, { signal })
    import('./globe').then(({ makeGlobe }) => makeGlobe(node, signal, () => redraw.current())).then(draw => {
      if (signal.aborted) return
      if (!draw) return stop()
      const tilt = () => {
        raf = 0
        dx += .16 * (targetX - dx)
        dy += .16 * (targetY - dy)
        redraw.current()
        if (Math.abs(targetX - dx) + Math.abs(targetY - dy) > .001) raf = requestAnimationFrame(tilt)
      }
      redraw.current = () => {
        if (at.current >= 3.07) return
        const weight = 1 - ease(.01, .45, at.current)
        const visible = draw(at.current, dx * weight, dy * weight)
        orb.classList.toggle('rendered', !!visible)
      }
      redraw.current()
      window.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || at.current > .45) return
        targetX = (event.clientX / innerWidth - .5) * .64
        targetY = (event.clientY / innerHeight - .5) * .42
        if (!raf) raf = requestAnimationFrame(tilt)
      }, { signal, passive: true })
    }).catch(stop)
    return stop
  }, [])
  return createPortal(<canvas ref={canvas} aria-hidden="true" />, orb)
}

export function Gallery({ time, en, simple }: { time: number; en: boolean; simple: boolean }) {
  const title = simple ? 1 : storyAt(time).galleryTitle
  const description = en ? 'Beach photos orbiting the golden retriever' : 'Fotos de praia girando ao redor do cachorro'
  return (
    <>
      {!simple && time < 4.5 && <Globe time={time} />}
      {!simple && time > .55 && time < 3.42 && createPortal(
        <img className="still" src={href('/story/gallery.webp')} alt="" />, orb
      )}
      <section className="gallery" aria-labelledby="question" style={{ visibility: title ? 'visible' : 'hidden' }}>
        <h2 id="question" style={{ opacity: title, transform: 'translateY(' + 12 * (1 - title) + 'px)' }}>
          {en ? <>Do you really need<br />all of them?</> : <>Você precisa mesmo<br />de todas elas?</>}
        </h2>
        {simple && <NearImage src={href('/story/gallery.webp')} alt={description} />}
      </section>
    </>
  )
}
