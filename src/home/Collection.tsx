import { useState } from 'react'
import { href } from '../config'
import { NearImage } from './NearImage'
import { medals } from './medals/catalog'
import { useMedal } from './medals/useMedal'
import './collection.css'

export function Collection({ en }: { en: boolean }) {
  const [selected, select] = useState(medals[4])
  const { button, canvas, near } = useMedal(selected)
  const tier = selected.finish[en ? 1 : 0]
  const name = en ? selected.en : selected.pt
  const file = (id: string, thumbnail = false) =>
    href('/story/medals/' + (thumbnail ? 'thumb/' : '') + id + '.webp')
  return (
    <section className="collection wrap" id="conquistas" data-tier={selected.tier}
      aria-labelledby="awards-title" data-scene>
      <div className="collection-title">
        <h2 id="awards-title">{en ? 'Achievements' : 'Conquistas'}</h2>
        <p className="description">{en ? 'Finish On This Day to build your streak and earn medals.'
          : 'Complete o Neste Dia e ganhe medalhas por manter sua sequência.'}</p>
      </div>

      <div className="showcase">
        <button className="medallion" ref={button} type="button"
          aria-label={(en ? 'Flip medal' : 'Virar medalha') + ' · ' + name + ' · ' + tier}
          aria-describedby="rotation-help" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home">
          <canvas ref={canvas} width="800" height="800" hidden aria-hidden="true" />
          <span className="poster" aria-hidden="true">
            <img src={file(selected.id, !near)} alt="" draggable={false} />
            <span className="verso" style={{ maskImage: 'url("' + file(selected.id, !near) + '")' }} />
          </span>
        </button>
        <div role="status" aria-atomic="true" key={selected.id} className="award-name">
          <h3>{name} <span>{selected.days} {en ? 'days in a row' : 'dias seguidos'}</span></h3>
        </div>
        <p id="rotation-help">
          <svg width="23" height="20" viewBox="0 0 26 22" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" aria-hidden="true">
            <path d="M8 4v10M18 4v10M4 10c-2 1-3 2.1-3 3.5C1 16.5 6.4 19 13 19s12-2.5 12-5.5c0-1.4-1-2.5-3-3.5M19.5 14.2 22 10l3.5.7" />
          </svg>
          {en ? 'Drag to rotate · Tap to flip' : 'Arraste para girar · Toque para virar'}
          <span className="deck-sr">{en ? 'Use arrow keys to rotate. Home shows the front.' : 'Use as setas para girar. Home volta à frente.'}</span>
        </p>
      </div>

      <div className="medal-grid" role="group" aria-label={en ? 'Select a medal' : 'Selecione uma medalha'}>
        {medals.map(medal => (
          <button key={medal.id} type="button" aria-pressed={medal === selected}
            aria-label={(en ? medal.en : medal.pt) + ' · ' + medal.finish[en ? 1 : 0]}
            onClick={() => select(medal)}>
            <span className="tier-art">
              <NearImage src={file(medal.id, true)} alt="" width="190" height="190" draggable={false} />
            </span>
            <span className="tier-name">{medal.finish[en ? 1 : 0]}</span>
          </button>))}
      </div>
    </section>
  )
}
