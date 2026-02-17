export type Language = 'en' | 'es'

const LANGUAGE_KEY = 'preferred_language'

// Save language preference
export const saveLanguage = (language: Language): void => {
  if (typeof window === 'undefined') return

  localStorage.setItem(LANGUAGE_KEY, language)
}

// Detect user's browser locale
export const detectBrowserLocale = (): Language => {
  if (typeof window === 'undefined') return 'en'

  const browserLang = navigator.language?.split('-')[0] || 'en'
  return browserLang === 'es' ? 'es' : 'en'
}

// Get user's saved language preference
export const getSavedLanguage = (): Language | null => {
  if (typeof window === 'undefined') return null

  const saved = localStorage.getItem(LANGUAGE_KEY)
  return (saved as Language) || null
}

// Initialize language with proper priority: saved > browser > default (en)
export const getInitializeLanguage = (): Language => {
  const saved = getSavedLanguage()
  if (saved) return saved

  const detected = detectBrowserLocale()
  return detected
}
