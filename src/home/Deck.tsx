import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { NearImage } from './NearImage'
import { href } from '../config'
import { cards, cardPose, dragDecision, readDeck, type Direction } from './deckMotion'
import './deck.css'

type Props = {
  en?: boolean
  progress: number
  active: boolean
  onLight: (amount: number) => void
  onManual: (index: number | null) => void
}

type Session = { at: number; choices: Direction[] }
type Drag = { pointer: number; x: number; y: number; width: number; horizontal: boolean }

function description(card: (typeof cards)[number], en: boolean) {
  return en ? {
    blur: 'Blurry landscape',
    dog: 'Dog on the beach',
    print: 'Sample receipt',
    sunset: 'Sunset',
  }[card.id] : card.description
}

function image(id: string) {
  return href(`/story/${id}.webp`)
}

function Mark({ keep }: { keep: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={keep ? 3 : 2}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={keep ? 'm5 12 5 5 9-11' : 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'} />
    </svg>
  )
}

function Review({ choices, change, reset, entering, en }: {
  en: boolean
  choices: Direction[]
  change: (index: number) => void
  reset: () => void
  entering?: number
}) {
  const marked = choices.filter((value) => value < 0).length
  return (
    <div className="deck-review" inert={entering !== undefined} style={{ opacity: entering }}>
      <strong>{en ? 'Review' : 'Revisão'}</strong>
      <span role="status">
        {marked} {en ? 'to delete' : 'para apagar'} · {cards.length - marked} {en ? 'to keep' : 'para manter'}
      </span>
      <div className="deck-grid">
        {cards.map((card, i) => (
          <button key={card.id} type="button" onClick={() => change(i)}
            aria-label={`${en ? 'Mark for deletion' : 'Marcar para apagar'} · ${description(card, en)}`} aria-pressed={choices[i] < 0}>
            <NearImage src={image(card.id)} alt="" draggable={false} />
            <span className="deck-mark" data-keep={choices[i] > 0}><Mark keep={choices[i] > 0} /></span>
          </button>
        ))}
      </div>
      <span>{en ? 'Tap to change your mind.' : 'Toque para mudar de ideia.'}<br />
        {en ? 'These are sample photos.' : 'São fotos de exemplo.'}</span>
      <button type="button" onClick={reset}>{en ? 'Start over' : 'Recomeçar'}</button>
    </div>
  )
}

export function Deck({ progress, active, onLight, onManual, en = false }: Props) {
  const [manual, setManual] = useState<Session | null>(null)
  const [offset, setOffset] = useState<number | null>(null)
  const phone = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const auto = readDeck(progress)
  const choices = manual?.choices ?? cards.slice(0, auto.index).map((card) => card.direction)
  const index = choices.length
  const current = cards[index]
  const x = manual ? offset ?? 0 : auto.x
  const reveal = Math.min(1, Math.abs(x) / .18)
  const emerge = Math.min(1, Math.max(0, Math.abs(x) - .18) / .92)
  const preview = !manual && index === cards.length - 1 && emerge > .53

  // Give the timeline back to the page on deliberate scroll, never by timeout.
  if (manual && (!active || Math.abs(progress - manual.at) > 0.045)) {
    setOffset(null)
    setManual(null)
  }
  useEffect(() => {
    if (!manual) drag.current = null
    onManual(manual?.choices.length ?? null)
  }, [manual, onManual])

  useEffect(() => {
    if (!manual) return
    const light = offset === null ? manual.choices.at(-1) ?? 0 : Math.max(-1, Math.min(1, offset * 5))
    onLight(light)
    const timer = offset === null ? window.setTimeout(() => onLight(0), 280) : undefined
    return () => {
      window.clearTimeout(timer)
      onLight(0)
    }
  }, [manual, onLight, offset])

  const update = (next: Direction[]) => {
    // When a control disappears or becomes disabled, keep keyboard navigation
    // inside the demo without changing the page's scroll position.
    if (index !== next.length && (index === cards.length || next.length === cards.length || !next.length)
        && phone.current?.contains(document.activeElement)) {
      phone.current.focus({ preventScroll: true })
    }
    setManual({ choices: next, at: progress })
    drag.current = null
    setOffset(null)
  }
  const choose = (direction: Direction) => {
    if (active && current) update([...choices, direction])
  }
  const undo = () => update(choices.slice(0, -1))
  const reset = () => update([])
  const change = (i: number) => update(choices.map((d, j) => i === j ? (d > 0 ? -1 : 1) : d))

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!active || !current || !event.isPrimary || event.button !== 0) return
    const box = event.currentTarget
    drag.current = {
      pointer: event.pointerId, x: event.clientX, y: event.clientY,
      width: box.getBoundingClientRect().width, horizontal: false,
    }
    box.setPointerCapture(event.pointerId)
  }
  function move(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (!gesture || gesture.pointer !== event.pointerId) return
    const dx = event.clientX - gesture.x
    if (!gesture.horizontal) {
      if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(event.clientY - gesture.y)) return
      gesture.horizontal = true
      setManual({ at: progress, choices })
    }
    setOffset(Math.max(-0.86, Math.min(0.86, dx / gesture.width)))
  }
  function end(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (!gesture || gesture.pointer !== event.pointerId) return
    drag.current = null
    const decision = dragDecision((event.clientX - gesture.x) / gesture.width)
    if (event.type === 'pointerup' && gesture.horizontal && decision) choose(decision)
    setOffset(null)
  }
  function key(event: KeyboardEvent<HTMLDivElement>) {
    if (!active || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' && current) choose(-1)
    else if (event.key === 'ArrowRight' && current) choose(1)
    else if (event.key === 'Backspace' && index) undo()
    else if (event.key === 'Escape') reset()
    else return
    event.preventDefault()
  }

  return (
    <div className="deck" ref={phone} role="group" aria-label={en ? 'Demo with sample photos' : 'Demonstração com fotos de exemplo'}
      tabIndex={active ? 0 : -1} inert={!active} onKeyDown={key}
      data-manual={manual !== null || undefined} data-dragging={offset !== null || undefined}>
      <div className="deck-frame" aria-hidden="true">
        <div className="deck-top"><img src={image('phone')} alt="" /></div>
        <div className="deck-bottom"><img src={image('phone')} alt="" /></div>
        <div className="deck-counter">{en ? 'Random' : 'Aleatório'}
          <small><span><i style={{ transform: `scaleX(${index / cards.length})` }} /></span>{index}/{cards.length}</small>
        </div>
      </div>
      <span className="deck-sr" aria-live={manual ? 'polite' : 'off'} aria-atomic="true">
        {current ? (en
          ? `Photo ${index + 1} of ${cards.length}. ${description(current, en)}. Left to mark. Right to keep.`
          : `Foto ${index + 1} de ${cards.length}. ${current.description}. Esquerda para marcar. Direita para manter.`)
          : (en ? 'Review' : 'Revisão')}
      </span>
      <div className="deck-stack" aria-hidden="true" onPointerDown={start} onPointerMove={move}
        onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
        {cards.map(({ id, ratio }, i) => {
          const dx = i === index ? x : i < index ? choices[i] * 1.30 : 0
          const { transform, opacity, lift } = cardPose(dx)
          const next = i > index
          return (
            <div key={id} className="deck-card" data-card={id} style={{
              zIndex: cards.length - i,
              aspectRatio: ratio,
              opacity: next ? (i === index + 1 ? (reveal + emerge) / 2 : 0) : opacity,
              transform: next ? `scale(${.84 + emerge * .16})` : transform,
              boxShadow: `0 16px 28px rgb(0 0 0 / ${0.22 * lift})`,
            }}>
              <NearImage src={image(id)} alt="" draggable={false} />
              <span className="deck-mark" data-keep={dx > 0} style={{ opacity: lift }}><Mark keep={dx > 0} /></span>
            </div>
          )
        })}
      </div>
      {current && (
        <>
          <button type="button" className="deck-control deck-reset" aria-label={en ? 'Restart demo' : 'Recomeçar a demonstração'} onClick={reset} />
          <button type="button" className="deck-control deck-undo" aria-label={en ? 'Undo' : 'Desfazer'} disabled={!index} onClick={undo} />
          <button type="button" className="deck-control deck-drop" aria-label={en ? 'Mark for deletion' : 'Marcar para apagar'} onClick={() => choose(-1)} />
          <button type="button" className="deck-control deck-save" aria-label={en ? 'Keep' : 'Manter'} onClick={() => choose(1)} />
        </>
      )}
      {(!current || preview) && (
        <Review en={en} choices={preview ? [...choices, current.direction] : choices}
          entering={preview ? (emerge - .53) / .47 : undefined} change={change} reset={reset} />
      )}
    </div>
  )
}
