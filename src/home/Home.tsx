import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { AppStoreButton, Footer, Nav } from '../components/Chrome'
import { href } from '../config'
import { Features } from './Features'
import { SwipeDemo } from './SwipeDemo'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const statement = 'Nada sai do seu iPhone. Sem conta. Sem anúncios. Sem rastreamento.'

export function Home() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero: one orchestrated entrance.
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .from('.hero__icon', { scale: 0.6, opacity: 0, duration: 0.9 })
          .from('.hero__line', { yPercent: 110, duration: 1, stagger: 0.12 }, '-=0.55')
          .from('.hero__sub, .hero__cta', { y: 18, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.6')

        // Statement: words light up as they cross the viewport.
        gsap.fromTo(
          '.statement__word',
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: '.statement', start: 'top 75%', end: 'bottom 45%', scrub: true },
          },
        )

        // Closing CTA.
        gsap.from('.cta > *', {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.cta', start: 'top 80%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <Nav current="home" />

      <main>
        <section className="hero">
          <img className="hero__icon" src={href('/app-icon.png')} alt="Ícone do Fachina" />
          <h1 className="hero__title">
            <span className="hero__mask"><span className="hero__line">Faxina na galeria.</span></span>
            <span className="hero__mask"><span className="hero__line hero__line--muted">Com um swipe.</span></span>
          </h1>
          <p className="hero__sub">
            Revise milhares de fotos em minutos. Direita mantém, esquerda apaga.
            <br />
            Tudo no seu iPhone.
          </p>
          <div className="hero__cta">
            <AppStoreButton />
            <a className="textlink" href="#como-funciona">Veja como funciona</a>
          </div>
        </section>

        <SwipeDemo />

        <section className="statement" aria-label="Privacidade">
          <p className="wrap">
            {statement.split(' ').map((word, i) => (
              <span key={i} className="statement__word">{word} </span>
            ))}
          </p>
        </section>

        <Features />

        <section className="cta">
          <img className="cta__icon" src={href('/app-icon.png')} alt="" />
          <h2>Sua galeria, leve de novo.</h2>
          <p>Grátis para começar. Fachina Pro quando quiser ir além.</p>
          <AppStoreButton />
        </section>
      </main>

      <Footer />
    </div>
  )
}
