import type { SiteLanguage } from './languages'
import zh from './i18n/zh.json'
import en from './i18n/en.json'
import ja from './i18n/ja.json'
import es from './i18n/es.json'
import ko from './i18n/ko.json'

export const productTranslations: Record<SiteLanguage, Record<string, string>> = {
  zh,
  en,
  ja,
  es,
  ko,
}
