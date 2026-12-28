import { useState } from 'react'
import { portugueseOnce, rememberLanguage } from './language'
import { NearImage } from './NearImage'
import { href, site } from '../config'
import './plans.css'

function Features({ list }: { list: string[] }) {
  return <ul>{list.map(feature => (
    <li key={feature}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="m4 10 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {feature}
    </li>))}
  </ul>
}

export function Plans({ en }: { en: boolean }) {
  const [yearly, setYearly] = useState(true)
  const free = en
    ? ['Swipe and review before deleting', 'Duplicates and similar photos', 'On This Day and monthly reviews', 'Recent and Random shortcuts']
    : ['Swipe e revisão antes de apagar', 'Duplicatas e fotos parecidas', 'Neste Dia e revisão por mês', 'Atalhos Recentes e Aleatório']
  const pro = en
    ? ['Everything in the free version', 'Full calendar for On This Day', 'Albums and media categories', 'Smart groups by subject']
    : ['Tudo da versão grátis', 'Calendário completo do Neste Dia', 'Álbuns e categorias de mídia', 'Grupos inteligentes por assunto']
  return (
    <section className="plans wrap" id="planos" aria-labelledby="plans-title" data-scene>
      <h2 id="plans-title">{en ? 'Start for free.' : 'Comece de graça.'}</h2>
      <div className="options">
        <section className="plan">
          <h3>Fachina</h3>
          <div className="price">{en ? 'Free' : 'Grátis'}</div>
          <Features list={free} />
          <a className="install" data-store href={site.appStoreUrl}>{en ? 'Get Fachina' : 'Baixar grátis'}</a>
        </section>
        <section className="plan pro">
          <h3>Fachina Pro</h3>
          {en ? <div className="price local">Monthly or yearly</div> :
            <div className="price-line">
              <div className="price" aria-live="polite" aria-atomic="true">
                <span key={String(yearly)}>{yearly ? 'R$ 59,90' : 'R$ 19,90'}</span>
                <small>{yearly ? '/ano' : '/mês'}</small>
              </div>
              <div className="period" role="group" aria-label="Período da assinatura" data-yearly={yearly}>
                <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Mensal</button>
                <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Anual</button>
              </div>
            </div>}
          <Features list={pro} />
          <p>{en ? 'Optional in-app subscription. See the App Store for local pricing.'
            : 'Assinatura opcional dentro do app. Preços no Brasil.'}</p>
        </section>
      </div>
    </section>
  )
}

export function Invitation({ en }: { en: boolean }) {
  const suffix = en ? '#en' : ''
  const otherLanguage = en ? 'pt-BR' : 'en'
  return (
    <div className="invitation">
      <section className="finale wrap" aria-labelledby="invitation-title" data-scene>
        <div className="orbit" aria-hidden="true">
          <i className="emoji star" />
          <i className="emoji dog" />
          <i className="emoji palm" />
          <i className="emoji photo" />
          <i className="emoji love" />
          <i className="emoji filmstrip" />
          <NearImage src={href('/story/brand.webp')} alt="" width="128" height="128" />
        </div>
        <h2 id="invitation-title">{en ? 'Ready for a' : 'Bora fazer uma'} <span>Fachina?</span></h2>
        <a className="badge" data-store href={site.appStoreUrl}>
          <NearImage src={href(en ? '/story/app-store-en.svg' : '/story/app-store.svg')} alt={en ? 'Download on the App Store' : 'Baixar na App Store'} width="168" height="56" />
        </a>
        <p>{en ? 'Free to start · Requires iOS 26 or later' : 'Grátis para começar · iOS 26 ou superior'}</p>
      </section>

      <footer className="invitation-footer wrap">
        <nav aria-label={en ? 'Legal and support' : 'Informações e suporte'}>
          <a href={href('/privacidade/' + suffix)}>{en ? 'Privacy policy' : 'Política de privacidade'}</a>
          <a href={href('/termos/' + suffix)}>{en ? 'Terms of Use' : 'Termos de uso'}</a>
          <a href={href('/suporte/' + suffix)}>{en ? 'Support' : 'Suporte'}</a>
        </nav>
        <nav aria-label={en ? 'Social media' : 'Redes sociais'}>
          <a href="https://www.instagram.com/fachina.app/" referrerPolicy="no-referrer">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.3" cy="6.65" r=".45" />
            </svg>
            Instagram
          </a>
          <a href="https://www.tiktok.com/@fachina.app" referrerPolicy="no-referrer">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M14 2h3c.3 2.9 2.4 5.2 5 5.7V11a10.5 10.5 0 0 1-5-1.7v6.6a6.7 6.7 0 1 1-8.1-6.5v3.5a3.4 3.4 0 1 0 4.5 3.2V2Z" />
            </svg>
            TikTok
          </a>
        </nav>
        <a className="language" href={href(en ? '/' : '/en/')} hrefLang={otherLanguage} lang={otherLanguage}
          onClick={event => {
            // If storage is blocked, let an explicit return to Portuguese
            // bypass automatic detection for this navigation only.
            if (!rememberLanguage(otherLanguage) && otherLanguage === 'pt-BR') {
              event.currentTarget.hash = portugueseOnce
            }
          }}>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4" ry="10" /><path d="M2 12h20" />
          </svg>
          {en ? 'Português (Brasil)' : 'English'}
        </a>
        <small>{en ? 'Made in Brazil by Gabriel Fachini.' : 'Feito no Brasil por Gabriel Fachini.'}</small>
      </footer>
    </div>
  )
}
