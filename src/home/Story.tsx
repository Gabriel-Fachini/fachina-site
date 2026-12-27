import { useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Deck } from './Deck'
import { cards, readDeck } from './deckMotion'
import { useStory } from './useStory'

function Hint({ keep = false, en }: { keep?: boolean; en: boolean }) {
  return (
    <div className={keep ? 'hint keep' : 'hint remove'}>
      <svg viewBox="0 0 32 32" aria-hidden="true" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={keep ? 'M5 16h22M17 6l10 10-10 10' : 'M27 16H5M15 6 5 16l10 10'} />
      </svg>
      <strong>{keep ? (en ? 'Keep' : 'Manter') : (en ? 'Delete' : 'Apagar')}</strong>
      <span>{keep ? (en ? 'Swipe right' : 'Deslize para a direita') : (en ? 'Swipe left' : 'Deslize para a esquerda')}</span>
    </div>
  )
}

export function Story({ en }: { en: boolean }) {
  const { progress, simple } = useStory()
  const [gesture, setGesture] = useState(0)
  const [manual, setManual] = useState<number | null>(null)
  const auto = readDeck(progress)
  const review = (manual ?? auto.index) === cards.length
  const light = manual === null ? Math.max(-1, Math.min(1, auto.x * 5)) : gesture
  useLayoutEffect(() => {
    const style = document.querySelector<HTMLElement>('.opening')!.style
    style.setProperty('--red', String(Math.max(0, -light)))
    style.setProperty('--green', String(Math.max(0, light)))
  }, [light])
  const deck = <Deck progress={progress} en={en} onLight={setGesture} onManual={setManual} />
  const guide = <>
    {!review && <><Hint en={en} /><Hint keep en={en} /></>}
    <p className="caption">
      <strong>{review ? (en ? 'Changed your mind?' : 'Mudou de ideia?') :
        (en ? 'Try swiping the photos.' : 'Experimente deslizar as fotos.')}</strong>{' '}
      {review ? (en ? 'Tap a photo to change your choice.' : 'Toque em uma foto para mudar a escolha.') :
        (en ? 'Review before you delete.' : 'Você revisa tudo antes de apagar.')}
    </p>
  </>

  if (simple) return <section className="static-demo wrap">
    <div className="static-deck">{deck}</div>
    <div className="static-guide">{guide}</div>
  </section>

  return <>
    {createPortal(deck, document.getElementById('root')!)}
    {createPortal(guide, document.getElementById('guide')!)}
  </>
}
