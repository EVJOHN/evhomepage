export type SiteLanguage = 'zh' | 'en' | 'ja' | 'es' | 'ko'

export type SiteLanguageOption = {
  code: SiteLanguage
  label: string
  name: string
  htmlLang: string
}

export const siteLanguageOptions: SiteLanguageOption[] = [
  { code: 'zh', label: '中文', name: '中文', htmlLang: 'zh-CN' },
  { code: 'en', label: 'English', name: 'English', htmlLang: 'en' },
  { code: 'ja', label: '日本語', name: '日本語', htmlLang: 'ja' },
  { code: 'es', label: 'Español', name: 'Español', htmlLang: 'es' },
  { code: 'ko', label: '한국어', name: '한국어', htmlLang: 'ko' },
]
