import { campaignQuery } from '../storeLink'

const preferenceKey = 'fachina.web.analytics'
type AnalyticsWindow = Window & { dataLayer?: IArguments[] }

function loadAnalytics(id: string) {
  const analyticsWindow: AnalyticsWindow = window
  const queue = analyticsWindow.dataLayer ??= []
  function tag(..._command: unknown[]) {
    queue.push(arguments)
  }

  const pageLocation = location.origin + location.pathname + campaignQuery(location.search)
  tag('js', new Date())
  tag('config', id, {
    page_location: pageLocation,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  document.addEventListener('click', event => {
    if (!Reflect.get(window, 'ga-disable-' + id) && event.target instanceof Element && event.target.closest('a[data-store]')) {
      tag('event', 'app_store_click', { page_location: pageLocation })
    }
  }, { capture: true })

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.append(script)
}

export function setupAnalytics(en: boolean) {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return

  const consent = document.createElement('aside')
  consent.className = 'analytics-consent'
  consent.hidden = true
  consent.setAttribute('aria-label', en ? 'Site analytics' : 'Medição do site')

  const description = document.createElement('p')
  description.textContent = en
    ? 'Allow Google Analytics to measure visits and App Store clicks on this site?'
    : 'Permitir que o Google Analytics meça visitas e cliques para a App Store neste site?'
  const reject = document.createElement('button')
  const allow = document.createElement('button')
  for (const button of [reject, allow]) button.type = 'button'
  reject.textContent = en ? 'Decline' : 'Recusar'
  allow.textContent = en ? 'Allow' : 'Permitir'
  consent.append(description, reject, allow)
  document.body.append(consent)

  function getPreference() {
    try { return localStorage.getItem(preferenceKey) } catch { return null }
  }

  function choose(value: 'allowed' | 'declined') {
    try { localStorage.setItem(preferenceKey, value) } catch { /* Keep the choice for this page. */ }
    consent.hidden = true
    Reflect.set(window, 'ga-disable-' + id, value === 'declined')
    if (value === 'allowed' && !loaded) {
      loaded = true
      loadAnalytics(id)
    }
  }

  let loaded = false
  reject.addEventListener('click', () => choose('declined'))
  allow.addEventListener('click', () => choose('allowed'))
  const settings = document.createElement('button')
  settings.type = 'button'
  settings.className = 'analytics-settings'
  settings.textContent = en ? 'Analytics preferences' : 'Preferências de medição'
  document.querySelector('.invitation-footer')?.append(settings)
  settings.addEventListener('click', () => {
    consent.hidden = false
    reject.focus()
  })

  const preference = getPreference()
  if (preference === 'allowed') choose('allowed')
  else if (preference !== 'declined') consent.hidden = false
}
