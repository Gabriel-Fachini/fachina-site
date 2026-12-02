import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { CheckCircle, ChevronLeft, Heart, Share, Trash, UndoArrow } from './icons'
import { demoPhotos } from './photos'

const total = demoPhotos.length

/**
 * Pinned section mirroring the app's swipe screen (nav bar with back /
 * progress pill / undo, photo card, delete · favorite+share · keep bar).
 * The phone enters as soon as the section shows up; the pinned, scrubbed
 * timeline only plays the swipes. With reduced motion it stays static.
 */
export function SwipeDemo() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Entrance: plays (not scrubbed) as soon as the section peeks in.
        gsap
          .timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: root.current, start: 'top 85%', toggleActions: 'play none none reverse' },
          })
          .from('.demo__phone', { y: 120, opacity: 0, duration: 1.1 })
          .from('.demo__copy > *', { y: 28, opacity: 0, stagger: 0.08, duration: 0.8 }, '<0.15')

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: `+=${total * 60}%`,
            pin: '.demo__stage',
            scrub: 0.6,
          },
        })

        const swipedAt: number[] = []
        demoPhotos.forEach((photo, i) => {
          const card = `.demo__card[data-i="${i}"]`
          const kind = photo.keep ? 'keep' : 'delete'
          const dir = photo.keep ? 1 : -1

          tl.to(`${card} .demo__tint--${kind}`, { opacity: 1, duration: 0.3 })
            .to(`${card} .demo__verdict--${kind}`, { opacity: 1, scale: 1, duration: 0.3 }, '<')
            .to(card, { x: 40 * dir, rotation: 4 * dir, duration: 0.3 }, '<')
            .to(`.demo__action--${kind}`, { scale: 1.14, duration: 0.15 }, '<0.1')
            .to(`.demo__action--${kind}`, { scale: 1, duration: 0.2 })
            .to(card, { xPercent: 150 * dir, x: 0, rotation: 16 * dir, duration: 0.5 }, '<')
          swipedAt.push(tl.duration())
          tl.to({}, { duration: 0.15 })
        })
        tl.to('.demo__done', { opacity: 1, scale: 1, duration: 0.4 }).to({}, { duration: 0.3 })

        const q = (sel: string) => root.current?.querySelector<HTMLElement>(sel)
        const keepEl = q('[data-count="keep"]')
        const delEl = q('[data-count="delete"]')
        const label = q('.demo__pill-label')
        const bar = q('.demo__pill-fill')
        const undo = q('.demo__undo')
        tl.eventCallback('onUpdate', () => {
          const done = demoPhotos.filter((_, i) => tl.time() >= swipedAt[i] - 0.25)
          if (keepEl) keepEl.textContent = String(done.filter((d) => d.keep).length)
          if (delEl) delEl.textContent = String(done.filter((d) => !d.keep).length)
          if (label) label.textContent = `${done.length}/${total}`
          if (bar) bar.style.transform = `scaleX(${done.length / total})`
          if (undo) undo.style.opacity = done.length > 0 ? '1' : '0.42'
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
            <div className="demo__status">
              <span>9:41</span>
              <span className="demo__status-icons">
                <i className="demo__signal" />
                <i className="demo__battery" />
              </span>
            </div>

            <div className="demo__nav">
              <span className="glass glass--circle"><ChevronLeft className="demo__icon" /></span>
              <span className="glass glass--pill">
                <span className="demo__pill-title">Neste Dia</span>
                <span className="demo__pill-progress">
                  <span className="demo__pill-track"><span className="demo__pill-fill" /></span>
                  <span className="demo__pill-label">0/{total}</span>
                </span>
              </span>
              <span className="glass glass--circle demo__undo"><UndoArrow className="demo__icon" /></span>
            </div>

            <div className="demo__deck">
              <div className="demo__done">
                <CheckCircle className="demo__done-icon" />
                <strong>Tudo revisado</strong>
                <span>Confira na aba Revisão</span>
              </div>
              {demoPhotos
                .map((photo, i) => (
                  <div
                    key={photo.id}
                    className="demo__card"
                    data-i={i}
                    style={{ background: photo.background, zIndex: total - i }}
                  >
                    <span className="demo__tint demo__tint--keep" />
                    <span className="demo__tint demo__tint--delete" />
                    <span className="demo__verdict demo__verdict--keep">Manter</span>
                    <span className="demo__verdict demo__verdict--delete">Deletar</span>
                  </div>
                ))
                .reverse()}
            </div>

            <div className="demo__actions">
              <span className="glass glass--action demo__action--delete"><Trash className="demo__icon demo__icon--lg" /></span>
              <span className="glass glass--capsule">
                <Heart className="demo__icon" />
                <Share className="demo__icon" />
              </span>
              <span className="glass glass--action demo__action--keep"><CheckCircle className="demo__icon demo__icon--lg" /></span>
            </div>
            <span className="demo__home" />
          </div>
        </div>
      </div>
    </section>
  )
}
