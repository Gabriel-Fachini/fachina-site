import { useState } from 'react'
import { NearImage } from './NearImage'
import { href } from '../config'
import './memories.css'

const memories = [
  { src: 'day-4', pt: 'Lago', en: 'Lake' },
  { src: 'day-7', pt: 'Floresta', en: 'Forest' },
  { src: 'day-3', pt: 'Montanhas', en: 'Mountains' },
]

function Album({ en }: { en: boolean }) {
  const [index, setIndex] = useState(0)
  const ago = en ? (index === 0 ? '1 year ago' : (index + 1) + ' years ago')
    : (index === 0 ? 'Há 1 ano' : 'Há ' + (index + 1) + ' anos')
  return (
    <button className="album" type="button" onClick={() => setIndex((index + 1) % memories.length)}
      aria-label={en ? 'Show next memory' : 'Ver próxima lembrança'}>
      {memories.map((picture, i) => (
        <span key={picture.src} className="snapshot" data-layer={(i + memories.length - index) % memories.length}>
          <NearImage src={href('/story/' + picture.src + '.webp')} alt="" draggable={false} />
        </span>
      ))}
      <span className="year" aria-live="polite" aria-atomic="true">
        <span className="deck-sr">{en ? memories[index].en : memories[index].pt}, </span>{ago}
      </span>
      <i className="emoji sun" aria-hidden="true" />
    </button>
  )
}

function Privacy({ en }: { en: boolean }) {
  const [hidden, setHidden] = useState(true)
  return (
    <section className="tile private" id="privacidade" data-scene aria-labelledby="private-title">
      <h2 id="private-title">{en ? 'Your photos stay yours' : 'Suas fotos são suas'}</h2>
      <p className="description">{en
        ? 'Fachina analyzes photos on your iPhone. No account, ads or tracking.'
        : 'O Fachina analisa as fotos no seu iPhone. Sem cadastro, anúncios ou rastreamento.'}</p>
      <button className="private-demo" type="button" aria-pressed={hidden}
        aria-label={en ? 'Blur sample photos' : 'Desfocar fotos de exemplo'} onClick={() => setHidden(!hidden)}>
        <span className="mosaic">
          {['beach', 'pet', 'day-3', 'day-7', 'sunset', 'day-4'].map(id =>
            <NearImage key={id} src={href('/story/' + id + '.webp')} alt="" draggable={false} />)}
        </span>
        <span className="eye">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M2 15C9 3 21 3 28 15C21 27 9 27 2 15Z" />
            <circle cx="15" cy="15" r="4" />
            {hidden && <><path stroke="white" strokeWidth="5.5" d="m5 4 20 22" /><path d="m4 5 20 22" /></>}
          </svg>
        </span>
      </button>
      <a href={href(en ? '/privacidade/#en' : '/privacidade/')}>
        {en ? 'Privacy policy' : 'Política de privacidade'}
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 13 13 3M3 3h10v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  )
}

export function Memories({ en }: { en: boolean }) {
  return (
    <div className="memories wrap">
      <section className="tile day" id="neste-dia" data-scene aria-labelledby="memory-title">
        <h2 id="memory-title">{en ? 'On This Day' : 'Neste Dia'}</h2>
        <p className="description">{en ? 'Rediscover photos you took on this day in years past.'
          : 'Reveja as fotos que você tirou nesta mesma data em outros anos.'}</p>
        <Album en={en} />
      </section>
      <Privacy en={en} />
    </div>
  )
}
