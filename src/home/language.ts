export type Language = 'pt-BR' | 'en'
const preferenceKey = 'fachina.language'
export const portugueseOnce = '#pt-BR'

export function rememberLanguage(language: Language): boolean {
  try {
    localStorage.setItem(preferenceKey, language)
    return true
  } catch {
    return false
  }
}
