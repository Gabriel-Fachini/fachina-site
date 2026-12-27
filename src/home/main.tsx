import { createRoot } from 'react-dom/client'
import { site } from '../config'
import { Story } from './Story'
import { Chapters } from './Chapters'

const en = document.documentElement.lang === 'en'
document.querySelectorAll<HTMLAnchorElement>('[data-store]').forEach(link => {
  link.href = site.appStoreUrl
})
const opening = document.querySelector('.opening')!
for (const id of ['como-funciona', 'experimentar']) {
  const target = document.createElement('span')
  target.className = 'scroll-marker'
  target.id = id
  opening.prepend(target)
}

createRoot(document.getElementById('root')!).render(<Story en={en} />)
createRoot(document.getElementById('chapters')!).render(<Chapters en={en} />)
document.querySelector<HTMLElement>('.after')!.hidden = true
// Restore a direct link once React has mounted the in-page targets.
if (location.hash) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
}
