import { cookies } from 'next/headers'
import { translations, supportedLanguages } from '@/lib/translations'

export async function getT() {
  const cookieStore = await cookies()
  const langCookie = cookieStore.get('meesho_language')?.value
  const language = (langCookie && supportedLanguages.includes(langCookie)) ? langCookie : 'English'
  
  const dict = translations[language] || translations['English']
  const fallbackDict = translations['English']
  
  return (key: string) => {
    return dict[key] || fallbackDict[key] || undefined
  }
}
