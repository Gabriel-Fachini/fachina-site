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

  let enabled = true
  try { enabled = localStorage.getItem(preferenceKey) !== 'declined' } catch { /* Use the site default. */ }

  const settings = document.createElement('button')
  settings.type = 'button'
  settings.className = 'analytics-settings'
  const label = en ? 'Site analytics' : 'Medição do site'
  settings.textContent = label

  let loaded = false
  function update() {
    settings.setAttribute('aria-pressed', String(enabled))
    Reflect.set(window, 'ga-disable-' + id, !enabled)
    if (enabled && !loaded) {
      loaded = true
      loadAnalytics(id)
    }
  }

  settings.addEventListener('click', () => {
    enabled = !enabled
    try { localStorage.setItem(preferenceKey, enabled ? 'allowed' : 'declined') } catch { /* Apply for this page. */ }
    update()
  })
  document.querySelector('.invitation-footer')?.append(settings)
  update()
}
