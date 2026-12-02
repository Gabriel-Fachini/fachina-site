import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Footer, Nav } from '../components/Chrome'
import '../styles.css'

type Props = {
  page: 'privacidade' | 'termos' | 'suporte'
  eyebrow: string
  title: string
  meta: ReactNode
  children: ReactNode
  /** English version, rendered below a divider at #en. */
  english: ReactNode
}

function LegalPage({ page, eyebrow, title, meta, children, english }: Props) {
  return (
    <>
      <Nav current={page} />
      <main className="legal">
        <div className="wrap">
          <p className="legal__eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="legal__meta">
            {meta} · <a href="#en">English</a>
          </p>
          {children}
          <hr className="legal__divider" />
          <section id="en" lang="en">
            {english}
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function mountLegalPage(props: Props) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <LegalPage {...props} />
    </StrictMode>,
  )
}
