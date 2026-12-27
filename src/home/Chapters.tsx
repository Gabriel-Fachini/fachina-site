import { useEffect, useRef, useState } from 'react'
import { NearImage } from './NearImage'
import { href } from '../config'
import { Film } from './Film'
import { Similar } from './Similar'
import { Memories } from './Memories'
import { Plans, Invitation } from './Plans'
import { ease } from './timeline'
import './chapters.css'

function ProductShot({ finale = false, en }: { finale?: boolean; en: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState<number | null>(null)
  useEffect(() => {
    const node = container.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (network?.saveData || /2g/.test(network?.effectiveType ?? '')) return
    let frame = 0
    const measure = () => {
      frame = 0
      const { top, height } = node.getBoundingClientRect()
      const h = window.innerHeight
      if (reduced.matches || top > h * 1.35 || top < -height - h / 2) setProgress(null)
      else setProgress(ease(h * .9, (h - height) * .48, top))
    }
    const update = () => { if (!frame) frame = requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    reduced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      reduced.removeEventListener('change', update)
    }
  }, [])
  return (
    <div ref={container} className="product-shot">
      <NearImage alt={finale ? (en ? 'Fachininho next to the app icon' : 'Fachininho ao lado do ícone do app') : ''}
        loading="lazy" decoding="async" src={href('/story/' + (finale ? 'finale' : 'lock') + '.webp')} />
      {progress !== null && <Film name={finale ? 'fachininho' : 'cadeado'} progress={progress} />}
    </div>
  )
}

export function Chapters({ en }: { en: boolean }) {
  useEffect(() => {
    const bar = document.querySelector('header.bar')!
    const light = document.getElementById('parecidas')!
    const opening = document.querySelector<HTMLElement>('.opening')!
    function contrast() {
      const pos = light.getBoundingClientRect()
      const visible = opening.classList.contains('simple') ||
        opening.getBoundingClientRect().bottom < window.innerHeight * 1.4
      bar.classList.toggle('ink', visible && pos.top < 54 && pos.bottom > 46)
    }
    // Native Tab can otherwise focus a choice still underneath the pinned phone.
    function revealOnFocus() {
      if (opening.classList.contains('simple')) return
      const overlap = opening.getBoundingClientRect().bottom - window.innerHeight
      if (overlap > 0) window.scrollBy({ top: overlap, behavior: 'instant' })
    }
    light.addEventListener('focusin', revealOnFocus)
    contrast()
    window.addEventListener('scroll', contrast, { passive: true })
    window.addEventListener('resize', contrast)
    return () => {
      light.removeEventListener('focusin', revealOnFocus)
      window.removeEventListener('scroll', contrast)
      window.removeEventListener('resize', contrast)
    }
  }, [])
  return (
    <>
      <div className="reveal"><Similar en={en} /></div>
      <Memories en={en} />
      <section id="privacidade" className="privacy" aria-labelledby="private-title">
        <h2 id="private-title">{en ? <>Your photos<br />are yours.</> : <>Suas fotos<br />são suas.</>}</h2>
        <ProductShot en={en} />
        <div>
          <p>{en ? <>Fachina analyzes your photos<br />on your iPhone.</> : <>O Fachina analisa as fotos<br />no seu iPhone.</>}</p>
          <strong>{en ? 'No account. No tracking.' : 'Sem conta. Sem rastreamento.'}</strong>
        </div>
      </section>
      <Plans en={en} />
      <Invitation en={en}><ProductShot en={en} finale /></Invitation>
      <a className="language" href={href(en ? '/' : '/en/')} hrefLang={en ? 'pt-BR' : 'en'}>
        {en ? 'Português (Brasil)' : 'English'}
      </a>
    </>
  )
}
