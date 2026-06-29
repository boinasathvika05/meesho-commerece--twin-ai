'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react'
import { generateSnapshot } from '@/lib/actions/snapshot'
import { BusinessSnapshot } from '@/types'

// Simple Counter Component to count up on load
function AnimatedCounter({ value, duration = 1000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = value
    if (start === end) return

    const totalMiliseconds = duration
    const incrementTime = Math.abs(Math.floor(totalMiliseconds / end))

    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start === end) clearInterval(timer)
    }, Math.max(incrementTime, 10))

    return () => clearInterval(timer)
  }, [value, duration])

  return <span>{count}</span>
}

interface BusinessSnapshotViewProps {
  initialSnapshot: BusinessSnapshot | {
    id: string
    user_id: string
    business_health: number
    growth_score: number
    risk_score: number
    top_opportunity: string
    recommended_action: string
    summary: string
    created_at: string
  }
}

export default function BusinessSnapshotView({ initialSnapshot }: BusinessSnapshotViewProps) {
  const [snapshot, setSnapshot] = useState(initialSnapshot)
  const [loading, setLoading] = useState(false)

  const handleRegenerate = async () => {
    if (loading) return
    setLoading(true)
    try {
      const data = await generateSnapshot()
      setSnapshot(data)
    } catch (err) {
      console.error('Failed to regenerate snapshot:', err)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 stroke-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    if (score >= 50) return 'text-purple-400 stroke-purple-400 bg-purple-500/10 border-purple-500/20'
    return 'text-fuchsia-500 stroke-fuchsia-500 bg-fuchsia-500/10 border-fuchsia-500/20'
  }

  const getScoreColorHex = (score: number) => {
    if (score >= 80) return '#10b981' // emerald-500
    if (score >= 50) return '#f59e0b' // purple-500
    return '#ef4444' // fuchsia-500
  }

  return (
    <div className="relative overflow-hidden rounded-3xl glass-card border-white/10 p-6 md:p-8 bg-gradient-to-br from-neutral-900 via-zinc-950 to-neutral-950 shadow-2xl">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title / Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-fuchsia-500/20">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-1.5">
              AI Business Snapshot
              {snapshot.id === 'demo' && (
                <span className="bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[9px] px-2 py-0.5 rounded-full uppercase font-bold tracking-wider font-sans">
                  Demo
                </span>
              )}
            </h2>
            <p className="text-[11px] text-zinc-500">Real-time health auditing and co-founder summary</p>
          </div>
        </div>

        <button
          onClick={handleRegenerate}
          disabled={loading}
          className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-fuchsia-600 border border-white/10 hover:border-fuchsia-500 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition-all duration-200 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Recalculating...' : 'Refresh Snapshot'}</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Score Circles */}
        <div className="md:col-span-1 flex flex-col items-center justify-center space-y-6 md:border-r border-white/10 md:pr-8 py-2">
          {/* Health Progress Ring */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* SVG circle */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 144 144">
              <circle
                cx="72"
                cy="72"
                r="62"
                className="stroke-white/5 fill-transparent"
                strokeWidth="8"
              />
              <motion.circle
                cx="72"
                cy="72"
                r="62"
                className="fill-transparent"
                strokeWidth="8"
                strokeDasharray={2 * Math.PI * 62}
                initial={{ strokeDashoffset: 2 * Math.PI * 62 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 62 * (1 - snapshot.business_health / 100) }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                stroke={getScoreColorHex(snapshot.business_health)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-extrabold text-white">
                <AnimatedCounter value={snapshot.business_health} />
              </span>
              <span className="text-zinc-500 text-xs block -mt-1">Health Score</span>
            </div>
          </div>

          {/* Growth & Risk Stats */}
          <div className="grid grid-cols-2 gap-4 w-full text-center">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
              <span className="text-[10px] text-zinc-500 uppercase font-semibold">Growth Score</span>
              <p className="text-lg font-bold text-emerald-400 mt-0.5">
                <AnimatedCounter value={snapshot.growth_score} />
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
              <span className="text-[10px] text-zinc-500 uppercase font-semibold">Risk Score</span>
              <p className="text-lg font-bold text-fuchsia-400 mt-0.5">
                <AnimatedCounter value={snapshot.risk_score} />
              </p>
            </div>
          </div>
        </div>

        {/* Insight Details */}
        <div className="md:col-span-2 flex flex-col justify-between py-1 space-y-6">
          <div className="space-y-4">
            {/* Top Opportunity */}
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${getScoreColor(snapshot.business_health)}`}>
                <ShieldCheck className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Top Opportunity</span>
                <p className="text-sm font-bold text-white">{snapshot.top_opportunity}</p>
              </div>
            </div>

            {/* Recommended Action */}
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-500 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4.5 h-4.5 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Recommended Action</span>
                <p className="text-xs text-zinc-200 leading-relaxed font-semibold">{snapshot.recommended_action}</p>
              </div>
            </div>
          </div>

          {/* Executive Summary Box */}
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl relative overflow-hidden">
            <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-fuchsia-500 rounded-full" />
            <h4 className="text-[10px] text-zinc-400 uppercase font-bold pl-2 tracking-wider">Executive Summary</h4>
            <p className="text-xs text-zinc-300 pl-2 mt-1.5 leading-relaxed">{snapshot.summary}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
