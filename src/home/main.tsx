import './analytics.css'
import { setupAnalytics } from './analytics'
import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { href, site } from '../config'
import { Story } from './Story'
import { Chapters } from './Chapters'

const en = document.documentElement.lang === 'en'
document.querySelector<HTMLAnchorElement>('[data-policy]')!.href = href(en ? '/privacidade/#en' : '/privacidade/')
document.querySelectorAll<HTMLAnchorElement>('[data-store]').forEach(link => {
  link.href = site.appStoreUrl
})

const header = document.querySelector<HTMLElement>('.bar')!
const menu = document.querySelector<HTMLButtonElement>('.menu')!
function expand(active: boolean) {
  header.classList.toggle('expanded', active)
  menu.setAttribute('aria-expanded', String(active))
}
menu.addEventListener('click', () => expand(!header.classList.contains('expanded')))
document.addEventListener('click', event => {
  if (!menu.contains(event.target as Node)) expand(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    expand(false)
    menu.focus()
  }
})
header.addEventListener('focusout', e => {
  if (!header.contains(e.relatedTarget as Node)) expand(false)
})

export function Home() {
  useLayoutEffect(() => {
    document.querySelectorAll<HTMLElement>('.bar [hidden], .try, .down').forEach(el => { el.hidden = false })
    document.querySelector<HTMLElement>('.after')!.hidden = true
    setupAnalytics(en)
    if (location.hash) requestAnimationFrame(() =>
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
  }, [])

  return <><Story en={en} /><Chapters en={en} /></>
}
createRoot(document.getElementById('chapters')!).render(<Home />)
