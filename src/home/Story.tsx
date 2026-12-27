import { useLayoutEffect, useRef, useState } from 'react'
import { Gallery } from './Gallery'
import { Deck } from './Deck'
import { readDeck } from './deckMotion'
import { beats, clamp, ease, storyAt } from './timeline'
import { useStory } from './useStory'
import { Sweep } from './Sweep'
import './story.css'

export function Story({ en }: { en: boolean }) {
  const { time, ready, simple } = useStory()
  const { phone, progress, reveal, wipe } = storyAt(time)
  const auto = readDeck(progress)
  const [gesture, setGesture] = useState(0)
  const [manual, setManual] = useState<number | null>(null)
  const review = manual === null ? time >= beats.review : manual === 4
  const phoneBox = useRef<HTMLDivElement>(null)
  const mounted = simple || ready >= 2
  useLayoutEffect(() => {
    const node = phoneBox.current
    if (!node || simple) return
    const screen = node.closest<HTMLElement>('.stage')!
    const track = () => {
      screen.style.setProperty('--px', (node.offsetLeft + node.offsetWidth / 2) + 'px')
      screen.style.setProperty('--py', (node.offsetTop + node.offsetHeight / 2) + 'px')
    }
    const resize = new ResizeObserver(track)
    resize.observe(node)
    resize.observe(screen)
    track()
    return () => resize.disconnect()
  }, [mounted, simple])
  const free = simple || manual !== null
  const active = simple || (time >= 3.31 && time < beats.sweep + .11)
  useLayoutEffect(() => {
    if (active && document.activeElement?.classList.contains('jump')) {
      phoneBox.current?.querySelector<HTMLElement>('.deck')?.focus({ preventScroll: true })
    }
  }, [active])
  const light = gesture || clamp(Math.abs(auto.x) * 5) * Math.sign(auto.x)
  const phase = Math.min(3, auto.index)
  const right = simple || (gesture ? gesture > 0 : phase % 2 === 1)
  const showPhone = simple || reveal > 0 && wipe < 1
  const positive = simple ? 1 : ease(3.86, 4.47, time) - ease(4.77, 5.16, time) + ease(5.49, 6.04, time)
  const heading = en ? <>One swipe.<br />One decision.</> : <>Um gesto.<br />Uma decisão.</>
  const keepText = en ? 'Right to keep.' : 'Direita para manter.'
  const gestures = en ? '← Mark · Keep →' : '← Marcar · Manter →'
  const markText = en ? 'Left to mark.' : 'Esquerda para marcar.'
  const reviewText = en ? 'Review before you delete.' : 'Você revisa tudo antes de apagar.'

  return (
    <>
      <a className="jump" href={simple ? '#simple-demo' : '#experimentar'}>
        {en ? 'Try the swipe demo' : 'Experimentar o swipe'}
      </a>
      {simple && <span id="simple-gallery" />}
      <Gallery time={time} en={en} simple={simple} />
      {simple && <span id="simple-demo" />}
      {mounted && (
        <section className="decision" aria-label={en ? 'Try swiping' : 'Experimente o swipe'}
          style={{ clipPath: wipe ? 'polygon(0 0, ' + (172 - 200 * wipe) + '% 0, ' + (132 - 200 * wipe) + '% 100%,0 100%)' : undefined, visibility: showPhone ? 'visible' : 'hidden', background: !simple && phone < 1 ? 'transparent' : undefined }}>
          {!simple && phone < 1 && <div className="phone-backdrop" style={{ opacity: phone }} />}
          <div className="daylight" style={{ opacity: positive }} />
          <div className="light-left" style={{ opacity: clamp(-light) }} />
          <div className="light-right" style={{ opacity: clamp(light) }} />
          <h2 style={{ opacity: simple ? 1 : reveal }}>{heading}</h2>
          <div className="phone" ref={phoneBox} style={{ visibility: !simple && !phone ? 'hidden' : undefined, transform: simple ? undefined :
            'perspective(850px) rotateY(' + (-90 * (1 - phone)) + 'deg) scale(' + (.68 + .32 * phone) + ')' }}>
            <Deck active={active} progress={progress} en={en} onLight={setGesture} onManual={setManual} />
            <i className="drop" /><i className="drop" /><i className="drop" />
          </div>
          <div className="instructions" style={{ opacity: simple ? 1 : phone, color: positive > .38 ? '#141415' : '#fff' }}>
            <strong>{review ? reviewText : free ? gestures : right ? keepText : markText}</strong>
            <p>{review ? (en ? 'You can still change your mind.' : 'Ainda dá para mudar de ideia.') :
              free || right ? reviewText : (en ? 'Nothing is deleted right away.' : 'Nada é apagado na hora.')}</p>
          </div>
        </section>
      )}
      {!simple && ready >= 3 && time > 4.7 && time < beats.end && <Sweep progress={wipe} />}
    </>
  )
}
