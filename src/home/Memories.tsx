import { useEffect, useRef } from 'react'
import { NearImage } from './NearImage'
import { href } from '../config'
import { ease } from './timeline'
import './memories.css'

// Follow the app's medal reveal: one turn, overshoot, then settle on the enamel.
function angle(t: number) {
  if (t < .72) return 386 * ease(0, .72, t)
  if (t < .88) return 386 - 33 * ease(.72, .88, t)
  return 353 + 7 * ease(.88, 1, t)
}

export function Memories({ en }: { en: boolean }) {
  const globe = useRef<HTMLButtonElement>(null)
  const medal = useRef<HTMLDivElement>(null)
  const inside = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sphere = globe.current!
    const coin = medal.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    function draw() {
      raf = 0
      const a = sphere.getBoundingClientRect()
      const b = coin.getBoundingClientRect()
      const height = window.innerHeight
      const angleAtGlobe = 46 * ((a.top + a.height / 2) / height - .55)
      const entrance = (height - b.top) / (.5 * height + b.height / 2)
      sphere.style.setProperty('--drift', reduced.matches ? '0deg' : angleAtGlobe + 'deg')
      coin.style.setProperty('--turn', (reduced.matches ? 0 : angle(entrance)) + 'deg')
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(entries => {
      const visible = entries[0].isIntersecting && !reduced.matches
      if (visible) window.addEventListener('scroll', schedule, { passive: true })
      else window.removeEventListener('scroll', schedule)
      schedule()
    })
    function observe() {
      observer.disconnect()
      observer.observe(sphere.closest('.memories')!)
    }
    observe()
    reduced.addEventListener('change', observe)
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', observe)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(raf)
    }
  }, [])

  function shake() {
    const layer = inside.current!
    layer.getAnimations().forEach(motion => motion.cancel())
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      layer.animate({ opacity: [1, .68, 1] }, 350)
      return
    }
    // Sample the damped impulse from the globe prototype. Scroll controls a separate layer.
    const frames = Array.from({ length: 55 }, (_, i) => {
      const t = i / 54
      const kick = Math.sin(t * 21) * Math.exp(-5 * t) * (1 - t)
      return { transform: `rotate(${-29 * kick}deg) scale(${1 + .08 * Math.abs(kick)})` }
    })
    layer.animate(frames, 1350)
  }

  const hint = en ? 'Shake the memory globe' : 'Agitar o globo de memórias'
  return (
    <div className="memories">
      <section id="neste-dia" className="memories-day" aria-labelledby="memory-title">
        <div className="memory-inner">
          <div className="memory-title">
            <p>{en ? 'On This Day' : 'Neste Dia'}</p>
            <h2 id="memory-title">
              {en ? 'Every day,' : 'Todo dia,'}<br />{en ? 'a memory.' : 'uma lembrança.'}
            </h2>
          </div>
          <button ref={globe} type="button" className="memory-globe" onClick={shake} aria-label={hint} title={hint}>
            <NearImage src={href('/story/memories.webp')} width="1000" height="1000" loading="lazy" decoding="async" alt="" />
            <span className="memory-window">
              <span ref={inside}>
                <NearImage src={href('/story/memories.webp')} width="1000" height="1000" loading="lazy" decoding="async" alt="" />
              </span>
            </span>
          </button>
          <p className="memory-description">
            {en ? 'Rediscover photos you took on this day in years past.' : 'Reveja as fotos que você tirou nesta data em outros anos.'}
          </p>
        </div>
      </section>

      <section id="conquistas" className="memories-awards" aria-labelledby="medal-title">
        <NearImage className="medal-halo" src={href('/story/medal-faisca-art.webp')} alt="" loading="lazy" decoding="async" width="810" height="1440" />
        <div className="memory-inner">
          <h2 id="medal-title" className="memory-title">
            {en ? 'One achievement' : 'Uma conquista'}<br />{en ? 'at a time.' : 'de cada vez.'}
          </h2>
          <div ref={medal} className="medal-studio" aria-hidden="true">
            <div className="medal-coin">
              {[0, 60, 120, 180, 240, 300].map(degrees => (
                <span key={degrees} className="medal-edge" style={{ rotate: degrees + 'deg' }}><i /></span>
              ))}
              <span className="medal-back" />
              <NearImage className="medal-front" src={href('/story/medal-faisca.webp')} width="856" height="856"
                loading="lazy" decoding="async" alt=""
                onLoad={event => medal.current?.style.setProperty('--enamel', `url("${event.currentTarget.currentSrc}")`)} />
            </div>
          </div>
          <p className="memory-description">
            <strong>{en ? 'Spark' : 'Faísca'}</strong>
            {en ? 'Finish On This Day three days in a row to earn your first streak medal.' : 'Conclua o Neste Dia por três dias seguidos e ganhe sua primeira medalha de sequência.'}
          </p>
        </div>
      </section>
    </div>
  )
}
