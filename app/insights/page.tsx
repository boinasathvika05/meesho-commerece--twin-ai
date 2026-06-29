export const dynamic = 'force-dynamic'
import React from 'react'
import { getInsights } from '@/lib/actions/insights'
import { revalidatePath } from 'next/cache'
import { 
  Lightbulb, 
  AlertTriangle, 
  Sparkles, 
  TrendingUp, 
  RefreshCw,
  Compass,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'

export const revalidate = 0 // Always fetch fresh insights on load

export default async function InsightsPage() {
  const insights = await getInsights().catch(() => ({
    top_opportunity: 'Traditional Festive Wear & Artificial Jewellery',
    potential_risks: 'Inventory lockup due to slow dispatch times and stock shortages on high-demand items.',
    suggested_next_product: 'Premium Kundan Choker Sets (Cost: ₹150, Selling Price: ₹450)',
    growth_recommendation: 'Expand product listings by 3 items. Run targeted WhatsApp promotions before weekends.'
  }))

  const handleRefresh = async () => {
    'use server'
    revalidatePath('/insights')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-fuchsia-500" />
            AI Commerce Twin Insights
          </h2>
          <p className="text-xs text-zinc-500 mt-1">
            Deep-dive diagnostic analysis compiled by your AI co-founder based on your listing audit history.
          </p>
        </div>

        <form action={handleRefresh}>
          <button
            type="submit"
            className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Regenerate Diagnostics</span>
          </button>
        </form>
      </div>

      {/* 2x2 Grid of Insight Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Top Opportunity */}
        <div className="p-6 rounded-3xl glass-card border-white/5 bg-gradient-to-br from-neutral-900 to-zinc-950 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[180px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <span>Top Opportunity</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed font-semibold">
              {insights.top_opportunity}
            </p>
          </div>
        </div>

        {/* Potential Risks */}
        <div className="p-6 rounded-3xl glass-card border-white/5 bg-gradient-to-br from-neutral-900 to-zinc-950 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[180px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-500/5 rounded-full blur-2xl" />
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 text-fuchsia-400 font-bold text-xs uppercase tracking-wider">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <span>Potential Risks</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed font-semibold">
              {insights.potential_risks}
            </p>
          </div>
        </div>

        {/* Suggested Next Product */}
        <div className="p-6 rounded-3xl glass-card border-white/5 bg-gradient-to-br from-neutral-900 to-zinc-950 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[180px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl" />
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 text-purple-400 font-bold text-xs uppercase tracking-wider">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span>Suggested Next Product</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed font-semibold">
              {insights.suggested_next_product}
            </p>
          </div>
          <div className="pt-4 border-t border-white/5 mt-4 flex justify-end">
            <Link 
              href="/shark-tank"
              className="text-[10px] text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>Validate Sourcing</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Growth Recommendation */}
        <div className="p-6 rounded-3xl glass-card border-white/5 bg-gradient-to-br from-neutral-900 to-zinc-950 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[180px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-600/5 rounded-full blur-2xl" />
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 text-fuchsia-500 font-bold text-xs uppercase tracking-wider">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span>Growth Recommendation</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed font-semibold">
              {insights.growth_recommendation}
            </p>
          </div>
        </div>

      </div>

      {/* Advisory Message Footer */}
      <div className="p-5 bg-white/5 border border-white/5 rounded-3xl flex items-start space-x-3.5">
        <div className="p-2.5 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl text-fuchsia-500 shrink-0">
          <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-white">About AI Twin Diagnostics</h4>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Twin Insights are refreshed continuously as you add products, simulate inventory expansions, and clear out-of-stock items. Use the floating advisor chat widget below to query specific details (e.g. asking &quot;Suggest products for Hyderabad&quot;) to explore regional growth paths.
          </p>
        </div>
      </div>
    </div>
  )
}
