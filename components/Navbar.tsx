'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'

export default function Navbar() {
  const pathname = usePathname()

  const { language, setLanguage, t } = useLanguage()

  const getPageTitle = (path: string) => {
    switch (path) {
      case '/dashboard':
        return t('nav.dashboard')
      case '/shark-tank':
        return t('nav.sharkTank')
      case '/content-generator':
        return t('nav.socialCopy')
      case '/growth-simulator':
        return t('nav.growthSimulator')
      case '/insights':
        return t('nav.insights')
      default:
        return t('nav.coFounderTerminal')
    }
  }

  const getBreadcrumbs = (path: string) => {
    const segments = path.split('/').filter(Boolean)
    if (segments.length === 0) return ['Home']
    return ['Meesho Twin', ...segments.map(s => s.replace('-', ' '))]
  }

  const breadcrumbs = getBreadcrumbs(pathname)

  return (
    <header className="border-b border-white/10 bg-zinc-950/60 backdrop-blur-md fixed top-0 right-0 left-64 z-20 px-8 flex items-center justify-between h-16">
      {/* Title / Breadcrumbs */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center space-x-1.5 text-zinc-500 font-medium uppercase tracking-wider text-[10px]">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span className="truncate max-w-[100px]">{crumb}</span>
              {idx < breadcrumbs.length - 1 && <ArrowRight className="w-2.5 h-2.5 text-zinc-600" />}
            </React.Fragment>
          ))}
        </div>
        <h1 className="font-semibold text-white -mt-0.5 text-sm">{getPageTitle(pathname)}</h1>
      </div>

      {/* Quick Status Info & Controls */}
      <div className="flex items-center space-x-4">

        <div className="hidden md:flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-[11px] text-zinc-300">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Gemini-2.5-Flash Active</span>
        </div>
      </div>
    </header>
  )
}
