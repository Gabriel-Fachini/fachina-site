import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { demoPhotos } from './photos'

/**
 * Pinned section: as the visitor scrolls, the cards on the phone are swiped
 * one by one (keep → right, delete → left) and the caption follows along.
 * With reduced motion the section is static: the phone shows the stack.
 */
export function SwipeDemo() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: `+=${demoPhotos.length * 70}%`,
            pin: '.demo__stage',
            scrub: 0.6,
          },
        })

        tl.from('.demo__phone', { y: 80, scale: 0.92, opacity: 0, duration: 0.6 })
          .from('.demo__copy > *', { y: 24, opacity: 0, stagger: 0.08, duration: 0.4 }, '<0.2')

        // Time at which each card has left the screen, to drive the counters
        // from the playhead (works the same scrolling up or down).
        const swipedAt: number[] = []
        demoPhotos.forEach((photo, i) => {
          const card = `.demo__card[data-i="${i}"]`
          const kind = photo.keep ? 'keep' : 'delete'
          const dir = photo.keep ? 1 : -1

          tl.to(`${card} .demo__stamp--${kind}`, { opacity: 1, duration: 0.25 })
            .to(`.demo__flash--${kind}`, { opacity: 1, duration: 0.25 }, '<')
            .to(card, { xPercent: 135 * dir, rotation: 18 * dir, duration: 0.6 }, '<0.1')
            .to(`.demo__flash--${kind}`, { opacity: 0, duration: 0.3 }, '<0.3')
          swipedAt.push(tl.duration())
        })

        tl.to('.demo__done', { opacity: 1, scale: 1, duration: 0.4 }).to({}, { duration: 0.4 })

        const keepEl = root.current?.querySelector('[data-count="keep"]')
        const delEl = root.current?.querySelector('[data-count="delete"]')
        tl.eventCallback('onUpdate', () => {
          const done = demoPhotos.filter((_, i) => tl.time() >= swipedAt[i] - 0.3)
          if (keepEl) keepEl.textContent = String(done.filter((d) => d.keep).length)
          if (delEl) delEl.textContent = String(done.filter((d) => !d.keep).length)
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="demo" id="como-funciona" ref={root}>
      <div className="demo__stage">
        <div className="demo__copy">
          <p className="eyebrow">Como funciona</p>
          <h2>
            Direita mantém.
            <br />
            Esquerda apaga.
          </h2>
          <p>
            Uma foto por vez, sem pensar demais. Nada é apagado na hora: tudo vai para a Revisão, e você confirma
            quando quiser.
          </p>
          <dl className="demo__counts">
            <div>
              <dt>Mantidas</dt>
              <dd className="is-keep" data-count="keep">0</dd>
            </div>
            <div>
              <dt>Para revisão</dt>
              <dd className="is-delete" data-count="delete">0</dd>
            </div>
          </dl>
        </div>

        <div className="demo__phone" aria-hidden="true">
          <div className="demo__screen">
            <span className="demo__flash demo__flash--keep" />
            <span className="demo__flash demo__flash--delete" />
            <div className="demo__done">
              <strong>Tudo revisado</strong>
              <span>Confira na aba Revisão</span>
            </div>
            {demoPhotos
              .map((photo, i) => (
                <div
                  key={photo.id}
                  className="demo__card"
                  data-i={i}
                  style={{ background: photo.background, zIndex: demoPhotos.length - i }}
                >
                  <span className="demo__stamp demo__stamp--keep">Manter</span>
                  <span className="demo__stamp demo__stamp--delete">Apagar</span>
                  <span className="demo__label">{photo.label}</span>
                </div>
              ))
              .reverse()}
          </div>
        </div>
      </div>
    </section>
  )
}
