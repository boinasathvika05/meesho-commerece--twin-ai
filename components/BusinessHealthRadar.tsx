'use client'

import React from 'react'
import { Activity } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'

export default function BusinessHealthRadar() {
  const { t } = useLanguage()

  const metrics = [
    { label: 'Revenue', value: 84, color: 'text-emerald-400', bar: 'bg-emerald-400' },
    { label: 'Inventory', value: 70, color: 'text-purple-400', bar: 'bg-purple-400' },
    { label: 'Customer', value: 79, color: 'text-blue-400', bar: 'bg-blue-400' },
    { label: 'Growth', value: 91, color: 'text-fuchsia-400', bar: 'bg-fuchsia-400' },
    { label: 'Returns', value: 28, color: 'text-rose-400', bar: 'bg-rose-400' },
  ]

  const getBlocks = (value: number) => {
    const filledCount = Math.round(value / 10)
    return '█'.repeat(filledCount)
  }

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden">
      <div className="flex items-center space-x-2 mb-6 text-white">
        <Activity className="w-5 h-5 text-fuchsia-400" />
        <h3 className="font-bold">{t('dashboard.healthRadar') || 'AI Business Health Radar'}</h3>
      </div>
      
      <div className="space-y-4 font-mono text-sm">
        {metrics.map((m) => (
          <div key={m.label} className="flex items-center">
            <span className="w-24 text-zinc-400">{t(`radar.${m.label.toLowerCase()}`) || m.label}</span>
            <span className={`${m.color} flex-1 tracking-widest`}>
              {getBlocks(m.value)}
            </span>
            <span className="w-8 text-right font-bold text-white">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
