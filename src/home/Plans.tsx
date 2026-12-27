import type { ReactNode } from 'react'
import { NearImage } from './NearImage'
import { href, site } from '../config'
import './plans.css'

export function Plans({ en }: { en: boolean }) {
  return (
    <section className="plans" id="planos" aria-labelledby="plans-title">
      <div className="plans-inner">
        <div className="plans-title">
          <h2 id="plans-title">{en ? 'Start' : 'Comece'}<br /><span>{en ? 'for free.' : 'de graça.'}</span></h2>
          <NearImage src={href('/story/star.webp')} width="440" height="440" alt="" loading="lazy" decoding="async" />
        </div>

        <div className="plans-details">
          <h3>Fachina</h3>
          <p>
            {en
              ? 'Review by month or use the Recent and Random shortcuts. Revisit memories with On This Day and find duplicates and similar photos.'
              : 'Revise por mês ou pelos atalhos Recentes e Aleatório. Use Neste Dia e encontre duplicatas e fotos parecidas.'}
          </p>
          <h3 className="plans-pro">Fachina Pro</h3>
          <p>
            {en
              ? 'Open any day on the calendar. Review by album or category, or use smart groups to sort photos by subject.'
              : 'Abra qualquer dia no calendário. Revise por álbum, categoria ou assunto com os grupos inteligentes.'}
          </p>

          {en ? (
            <p className="plans-note">Optional monthly or yearly subscription. See the App Store for local prices.</p>
          ) : (
            <>
              <p className="plans-prices">
                <strong>R$ 19,90<span>/mês</span></strong> ou <strong>R$ 59,90<span>/ano</span></strong>
              </p>
              <p className="plans-note">Assinatura opcional. Preços no Brasil.</p>
            </>
          )}

          <a className="plans-download" data-store href={site.appStoreUrl}>
            {en ? 'Download for free' : 'Baixar grátis'}
            <svg width="9" height="14" viewBox="0 0 9 14" aria-hidden="true">
              <path d="m1.5 1.5 5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export function Invitation({ en, children }: { en: boolean; children: ReactNode }) {
  const suffix = en ? '#en' : ''
  return (
    <div className="invitation">
      <section className="invitation-inner" aria-labelledby="invitation-title">
        <div className="invitation-art">{children}</div>
        <div className="invitation-copy">
          <h2 id="invitation-title">{en ? 'Ready for' : 'Bora fazer uma'}<br /><span>Fachina?</span></h2>
          <a className="invitation-badge" data-store href={site.appStoreUrl}>
            <NearImage src={href(en ? '/story/app-store-en.svg' : '/story/app-store.svg')} alt={en ? 'Download on the App Store' : 'Baixar na App Store'} width="161" height="54" loading="lazy" />
          </a>
          <p>{en ? 'Free to start · Requires iOS 26 or later' : 'Grátis para começar · iOS 26 ou superior'}</p>
        </div>
      </section>

      <footer className="invitation-footer">
        <nav aria-label={en ? 'Legal and support' : 'Informações e suporte'}>
          <a href={href('/privacidade/' + suffix)}>{en ? 'Privacy' : 'Privacidade'}</a>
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
        <small>{en ? 'Made in Brazil' : 'Feito no Brasil'}</small>
      </footer>
    </div>
  )
}
