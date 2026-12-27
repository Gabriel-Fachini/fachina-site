import { appStoreLink, campaignQuery } from './storeLink'

const incoming = typeof window === 'undefined' ? '' : window.location.search
const originQuery = campaignQuery(incoming)

export const site = {
  appStoreUrl: appStoreLink(incoming),
  /** Support e-mail shown on /suporte/. `null` hides the e-mail block. */
  supportEmail: 'gabriel.fm.fachini+fachina@gmail.com' as string | null,
  /** Terms and privacy are reviewed independently. */
  legalUpdatedAt: '2 de dezembro de 2026',
  legalUpdatedAtEn: 'December 2, 2026',
  privacyUpdatedAt: '26 de dezembro de 2026',
  privacyUpdatedAtEn: 'December 26, 2026',
}

/** Builds a link that respects Vite's `base` (GitHub Pages project path or custom domain). */
export function href(path: string) {
  const [route, anchor] = path.split('#')
  const base = import.meta.env.BASE_URL + route.replace(/^\//, '')
  // Only the approved pair follows internal page links. Assets stay cacheable.
  return base + (route.endsWith('/') ? originQuery : '') + (anchor ? '#' + anchor : '')
}
