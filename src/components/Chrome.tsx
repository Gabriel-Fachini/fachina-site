import { href, site } from '../config'

type Page = 'home' | 'privacidade' | 'termos' | 'suporte'

export function Nav({ current }: { current: Page }) {
  const link = (page: Page, label: string, extra = '') => (
    <a
      className={`nav__link ${extra}`}
      href={href(page === 'home' ? '/' : `/${page}/`)}
      aria-current={current === page ? 'page' : undefined}
    >
      {label}
    </a>
  )

  return (
    <header className="nav">
      <div className="wrap">
        <a className="nav__brand" href={href('/')}>
          <img src={href('/app-icon.png')} alt="" />
          Fachina
        </a>
        {link('privacidade', 'Privacidade', 'nav__link--hide-sm')}
        {link('termos', 'Termos', 'nav__link--hide-sm')}
        {link('suporte', 'Suporte')}
        <AppStoreButton small />
      </div>
    </header>
  )
}

export function AppStoreButton({ small = false }: { small?: boolean }) {
  const className = `btn${small ? ' btn--small' : ''}`
  if (!site.appStoreUrl) {
    return (
      <span className={className} aria-disabled="true">
        Em breve
      </span>
    )
  }
  return (
    <a className={className} href={site.appStoreUrl}>
      Baixar
    </a>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>Feito no Brasil por Gabriel Fachini. iPhone e App Store são marcas da Apple Inc.</span>
        <nav aria-label="Rodapé">
          <a href={href('/privacidade/')}>Privacidade</a>
          <a href={href('/termos/')}>Termos de uso</a>
          <a href={href('/suporte/')}>Suporte</a>
        </nav>
      </div>
    </footer>
  )
}
