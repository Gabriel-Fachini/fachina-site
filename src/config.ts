/** Site-wide settings. Fill these before linking the site in App Store Connect. */
export const site = {
  /** App Store link. `null` while the app is not live: the buttons read "Em breve". */
  appStoreUrl: null as string | null,
  /** Support e-mail shown on /suporte/. `null` hides the e-mail block. */
  supportEmail: 'gabriel.fm.fachini+fachina@gmail.com' as string | null,
  /** Last review of the legal pages. */
  legalUpdatedAt: '2 de dezembro de 2026',
  legalUpdatedAtEn: 'December 2, 2026',
}

/** Builds a link that respects Vite's `base` (GitHub Pages project path or custom domain). */
export const href = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
