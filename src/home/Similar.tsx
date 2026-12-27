import { useState } from 'react'
import { NearImage } from './NearImage'
import { href } from '../config'
import './similar.css'

const shots = [
  { src: 'pair', side: 'left', pt: 'Cachorro pulando', en: 'Dog jumping' },
  { src: 'dog', side: 'center', pt: 'Cachorro correndo', en: 'Dog running' },
  { src: 'pair', side: 'right', pt: 'Cachorro olhando para o lado', en: 'Dog looking to the side' },
]

export function Similar({ en }: { en: boolean }) {
  const [kept, setKept] = useState([false, true, false])
  const count = kept.filter(Boolean).length

  return (
    <section id="parecidas" className="similar wrap" aria-labelledby="similar-title" data-scene>
      <div className="similar-copy">
        <p className="eyebrow">{en ? 'Similar & Duplicates' : 'Parecidas e Duplicatas'}</p>
        <h2 id="similar-title">{en ? <>Which ones <br />stay?</> : <>Quais delas <br />ficam?</>}</h2>
        <p className="description">{en
          ? 'Fachina finds exact copies and groups similar shots so you can compare them side by side.'
          : 'O Fachina encontra cópias e agrupa fotos parecidas para você comparar lado a lado.'}</p>
      </div>

      <div className="picks" role="group" aria-label={en ? 'Choose which photos to keep' : 'Escolha quais fotos manter'}>
        <div className="shots">
          {shots.map((photo, index) =>
            <div className="slot" key={photo.side}>
              <button type="button" className="choice" aria-pressed={kept[index]}
                aria-label={(en ? 'Keep ' + photo.en : 'Manter ' + photo.pt)}
                onClick={() => setKept(values => values.map((v, i) => i === index ? !v : v))}>
                <NearImage src={href('/story/' + photo.src + '.webp')} alt="" draggable={false} style={{ objectPosition: photo.side }} />
                <span className="chosen" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5 9-11" />
                  </svg>
                </span>
              </button>
            </div>)}
        </div>
        <p className="tally">
          {en ? 'Tap the keepers' : 'Toque nas fotos que quer manter'}
          <span role="status">{count} {en ? 'of' : 'de'} {shots.length}</span>
        </p>
      </div>
    </section>
  )
}
