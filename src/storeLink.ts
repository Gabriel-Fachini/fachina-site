const direct = 'https://apps.apple.com/app/id6840192076'
const campaigns = [
  ['instagram', 'organic', 'instagram_bio'],
  ['tiktok', 'organic', 'tiktok_bio'],
  ['instagram', 'paid_social', 'instagram_ads'],
  ['tiktok', 'paid_social', 'tiktok_ads'],
] as const

/** Only campaign tokens issued by Apple may reach the download URL. */
function campaign(search: string) {
  const params = new URLSearchParams(search)
  const sources = params.getAll('utm_source')
  const media = params.getAll('utm_medium')
  if (sources.length !== 1 || media.length !== 1) return undefined

  return campaigns.find(([source, medium]) => source === sources[0] && medium === media[0])
}

export function campaignQuery(search: string): string {
  const match = campaign(search)
  return match ? `?utm_source=${match[0]}&utm_medium=${match[1]}` : ''
}

export function appStoreLink(search: string): string {
  const match = campaign(search)
  if (!match) return direct
  return `https://apps.apple.com/app/apple-store/id6840192076?pt=129887027&ct=${match[2]}&mt=8`
}
