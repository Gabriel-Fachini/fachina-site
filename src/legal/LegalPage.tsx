import { useEffect, type ReactNode } from 'react'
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

export function LegalPage({ page, eyebrow, title, meta, children, english }: Props) {
  useEffect(() => {
    if (window.location.hash === '#en') document.getElementById('en')?.scrollIntoView()
  }, [])
  return (
    <>
      <Nav current={page} />
      <main className="legal">
        <div className="wrap">
          <header className="legal__heading">
            <p className="legal__eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="legal__meta">
              {meta} <span aria-hidden="true">·</span> <a href="#en" lang="en">English</a>
            </p>
          </header>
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
