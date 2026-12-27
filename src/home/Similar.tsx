import { useState } from 'react'
import { NearImage } from './NearImage'
import { href } from '../config'
import './similar.css'

type Photo = {
  asset: 'pair' | 'dog' | 'mountains'
  side?: 'left' | 'right'
  pt: string
  en: string
}

const dogs: Photo[] = [
  { asset: 'pair', side: 'left', pt: 'Cachorro pulando', en: 'Dog jumping' },
  { asset: 'dog', pt: 'Cachorro olhando para a câmera', en: 'Dog looking at the camera' },
  { asset: 'pair', side: 'right', pt: 'Cachorro olhando para o lado', en: 'Dog looking to the side' },
]

const mountains: Photo[] = [
  { asset: 'mountains', side: 'left', pt: 'Montanhas ao amanhecer', en: 'Mountains at sunrise' },
  { asset: 'mountains', side: 'right', pt: 'Montanhas na sombra', en: 'Mountains in shade' },
]

function Choice({ item, best, en }: { item: Photo; best: boolean; en: boolean }) {
  const [kept, setKept] = useState(best)
  const name = en ? item.en : item.pt
  const suggested = best ? (en ? ', suggested' : ', sugestão') : ''
  return (
    <div className="similar-slot">
      <button
        type="button"
        className="similar-photo"
        onClick={() => setKept(!kept)}
        aria-label={(en ? 'Keep ' : 'Manter ') + name + suggested}
        aria-pressed={kept}
      >
        <NearImage src={href(`/story/${item.asset}.webp`)} alt="" loading="lazy" decoding="async"
          draggable={false} style={{ objectPosition: item.side }} />
        <span className="similar-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 5 5 9-11" />
          </svg>
        </span>
        {best && item.asset === 'mountains' && (
          <span className="similar-best" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 5Q10.7 13 18 14Q11 15 10 23Q9 15 2 14Q9.3 13 10 5M18 0Q18.5 4.5 22 5Q18.5 5.5 18 10Q17.5 5.5 14 5Q17.5 4.5 18 0" />
            </svg>
            {en ? 'Best of 2' : 'Melhor de 2'}
          </span>
        )}
      </button>
    </div>
  )
}

export function Similar({ en }: { en: boolean }) {
  return (
    <section id="parecidas" className="similar" aria-labelledby="similar-title">
      <div className="similar-layout">
        <div className="similar-intro">
          <h2 id="similar-title">{en ? 'Find similar' : 'Encontre as'}<br />{en ? 'photos.' : 'parecidas.'}</h2>
          <p>{en ? 'Fachina groups your photos.' : 'O Fachina agrupa as fotos.'}<br />
            {en ? 'You pick the keepers.' : 'Você escolhe quais ficam.'}</p>
          <i className="similar-orb" aria-hidden="true" />
          <i className="similar-orb" aria-hidden="true" />
        </div>
        <div className="similar-display">
          <div className="similar-row similar-dogs" role="group" aria-label={en ? 'Dog on the beach' : 'Cachorro na praia'}>
            {dogs.map((item, index) => <Choice key={item.en} item={item} best={index === 1} en={en} />)}
          </div>
          <div className="similar-row similar-hills" role="group" aria-label={en ? 'Mountain views' : 'Montanhas'}>
            {mountains.map((item, index) => <Choice key={item.en} item={item} best={index === 0} en={en} />)}
          </div>
          <i className="similar-orb" aria-hidden="true" />
        </div>
        <p className="similar-free">
          {en ? 'Similar and Duplicates' : 'Parecidas e Duplicatas'}<br />
          {en ? 'are included for free.' : 'estão no plano grátis.'}
        </p>
      </div>
    </section>
  )
}
