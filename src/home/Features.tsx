import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'

type Feature = { title: string; body: string; glyph: string; wide?: boolean; pro?: boolean }

const features: Feature[] = [
  {
    title: 'Neste Dia',
    body: 'Todo dia, as fotos tiradas nesta data em anos anteriores. Um pouco de nostalgia, um pouco de faxina.',
    glyph: '◷',
    wide: true,
  },
  {
    title: 'Parecidas',
    body: 'Encontra fotos quase iguais da mesma cena e sugere a melhor de cada grupo.',
    glyph: '❏',
    pro: true,
  },
  {
    title: 'Grupos inteligentes',
    body: 'Notas fiscais, prints, fotos de lousa e documentos, reunidos para você decidir de uma vez.',
    glyph: '✦',
    pro: true,
  },
  {
    title: 'Revisão antes de apagar',
    body: 'O swipe só marca. Você confere tudo numa grade e confirma quando quiser.',
    glyph: '✓',
  },
  {
    title: 'Por mês, álbum ou tipo',
    body: 'Vídeos, selfies, capturas de tela, Live Photos, sequências e muito mais.',
    glyph: '▦',
    pro: true,
  },
  {
    title: 'Feito no Brasil',
    body: 'Preço justo, sem assinatura semanal. Feito por um desenvolvedor independente.',
    glyph: '♥',
    wide: true,
  },
]

export function Features() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.features__head > *', {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.features__head', start: 'top 80%' },
        })
        gsap.set('.tile', { opacity: 0 })
        ScrollTrigger.batch('.tile', {
          start: 'top 88%',
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              { y: 60, opacity: 0, scale: 0.97 },
              { y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.9, ease: 'power3.out', overwrite: true },
            ),
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="features" ref={root}>
      <div className="wrap">
        <div className="features__head">
          <p className="eyebrow">Recursos</p>
          <h2>Tudo para deixar a galeria em dia.</h2>
        </div>
        <div className="bento">
          {features.map((f) => (
            <article key={f.title} className={`tile${f.wide ? ' tile--wide' : ''}`}>
              <span className="tile__glyph" aria-hidden="true">{f.glyph}</span>
              <h3>
                {f.title}
                {f.pro && <span className="tile__pro">Pro</span>}
              </h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
