export const dynamic = 'force-dynamic'
import React, { Suspense } from 'react'
import Link from 'next/link'
import { getProducts } from '@/lib/actions/products'
import { getSimulations } from '@/lib/actions/simulations'
import { getLatestSnapshot } from '@/lib/actions/snapshot'
import { createClient } from '@/lib/supabase/server'
import { getT } from '@/lib/i18n.server'
import BusinessSnapshotView from '@/components/BusinessSnapshotView'
import BusinessHealthRadar from '@/components/BusinessHealthRadar'
import CopyButton from '@/components/CopyButton'
import { 
  Package, 
  TrendingUp, 
  Zap, 
  Activity, 
  ArrowUpRight, 
  MessageSquare,
  ChevronRight
} from 'lucide-react'

export const revalidate = 0 // Disable cache for dashboard to fetch latest data

export default async function DashboardPage() {
  const t = await getT()
  const products = await getProducts().catch(() => [])
  const simulations = await getSimulations().catch(() => [])
  const snapshot = await getLatestSnapshot()

  // Fetch profile to check seller_connected status
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = user 
    ? await supabase.from('profiles').select('seller_connected').eq('id', user.id).single() 
    : { data: null }
    
  const { cookies } = await import('next/headers')
  const cookieStore = await cookies()
  const mockConnected = cookieStore.get('mock_seller_connected')?.value === 'true'

  const isSellerConnected = (profile?.seller_connected ?? false) || mockConnected

  // Calculate metrics
  const totalProducts = products.length
  
  const growthForecastVal = simulations.length > 0 
    ? simulations[0].growth_potential
    : 0

  const productsWithDemand = products.filter(p => p.demand_score !== null)
  const avgDemand = productsWithDemand.length > 0
    ? Math.round(productsWithDemand.reduce((acc, curr) => acc + (curr.demand_score || 0), 0) / productsWithDemand.length)
    : 0

  const businessHealth = snapshot ? snapshot.business_health : 78

  // Helper for recommendation color badge
  const getRecBadge = (rec: string | null) => {
    const r = rec?.toLowerCase()
    if (r === 'launch') return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
    if (r === 'avoid') return 'bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-500'
    return 'bg-purple-500/10 border-purple-500/20 text-purple-400'
  }

  // Get latest product for copy preview
  const latestProduct = products.length > 0 ? products[0] : null

  return (
    <div className="space-y-8">
      {/* Connect Seller Banner */}
      {!isSellerConnected && (
        <div className="relative overflow-hidden rounded-2xl glass-card border-fuchsia-500/20 bg-gradient-to-r from-fuchsia-500/10 to-purple-500/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center gap-4 z-10">
            <div className="w-12 h-12 rounded-full bg-fuchsia-500/20 flex items-center justify-center shrink-0 border border-fuchsia-500/30 text-fuchsia-400">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base">Supercharge your AI Twin</h3>
              <p className="text-zinc-400 text-xs mt-1 max-w-xl">
                Connect your Meesho seller account to unlock personalized insights, actual revenue forecasts, and data-driven product validation based on your historical performance.
              </p>
            </div>
          </div>
          <Link 
            href="/dashboard/connect-seller"
            className="z-10 whitespace-nowrap bg-white text-black hover:bg-zinc-200 font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-white/5 text-sm"
          >
            Connect Account
          </Link>
        </div>
      )}

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Products */}
        <div className="p-5 rounded-2xl glass-card border-white/5 relative overflow-hidden flex flex-col justify-between h-28">
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-[10px] uppercase font-bold tracking-wider">{t('dashboard.totalProducts') || 'Total Products'}</span>
            <Package className="w-4 h-4 text-zinc-500" />
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-white">{totalProducts}</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Audited catalog items</p>
          </div>
        </div>

        {/* Growth Forecast */}
        <div className="p-5 rounded-2xl glass-card border-white/5 relative overflow-hidden flex flex-col justify-between h-28">
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-[10px] uppercase font-bold tracking-wider">{t('dashboard.growth') || 'Growth Forecast'}</span>
            <TrendingUp className="w-4 h-4 text-zinc-500" />
          </div>
          <div className="mt-2">
            <h3 className={`text-2xl font-extrabold ${growthForecastVal > 0 ? 'text-emerald-400' : 'text-white'}`}>
              {growthForecastVal > 0 ? `+${growthForecastVal}%` : '0.0%'}
            </h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">From latest simulation</p>
          </div>
        </div>

        {/* Avg Demand */}
        <div className="p-5 rounded-2xl glass-card border-white/5 relative overflow-hidden flex flex-col justify-between h-28">
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-[10px] uppercase font-bold tracking-wider">{t('dashboard.avgDemand') || 'Avg Demand Rating'}</span>
            <Activity className="w-4 h-4 text-zinc-500" />
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-white">{avgDemand}%</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Meesho buyer alignment</p>
          </div>
        </div>

        {/* Business Health */}
        <div className="p-5 rounded-2xl glass-card border-white/5 relative overflow-hidden flex flex-col justify-between h-28">
          <div className="flex justify-between items-start text-zinc-500">
            <span className="text-[10px] uppercase font-bold tracking-wider">{t('dashboard.health') || 'Business Health'}</span>
            <Zap className="w-4 h-4 text-zinc-500" />
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-extrabold text-white">{businessHealth}%</h3>
            <p className="text-[10px] text-zinc-500 mt-0.5">Dynamic twin audit</p>
          </div>
        </div>
      </div>

      {/* AI Business Snapshot Hero Section */}
      {snapshot && (
        <Suspense fallback={<div className="h-48 glass-card rounded-2xl animate-pulse"></div>}>
          <BusinessSnapshotView initialSnapshot={snapshot} />
        </Suspense>
      )}

      {/* AI Business Health Radar */}
      <Suspense fallback={<div className="h-64 glass-card rounded-2xl animate-pulse"></div>}>
        <BusinessHealthRadar />
      </Suspense>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Recent Product Analyses (takes 2/3 space on large viewports) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center px-1">
            <div>
              <h3 className="font-bold text-white text-sm">Recent Product Validation Audits</h3>
              <p className="text-[10px] text-zinc-500">Last products scanned in the AI Shark Tank</p>
            </div>
            <Link 
              href="/shark-tank" 
              className="text-[10px] font-semibold text-fuchsia-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Verify New Product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="glass-card rounded-2xl border-white/5 p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto text-zinc-400">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-zinc-200">No Audited Products</h4>
                <p className="text-[11px] text-zinc-500 max-w-[280px] mx-auto mt-1">
                  Upload a product description in the AI Shark Tank to audit consumer demand.
                </p>
              </div>
              <div>
                <Link 
                  href="/shark-tank"
                  className="inline-flex bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold text-[10px] px-3.5 py-2 rounded-xl transition-all cursor-pointer"
                >
                  Go to Shark Tank
                </Link>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl border-white/5 divide-y divide-white/5 overflow-hidden">
              {products.slice(0, 5).map((product) => (
                <div key={product.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-all">
                  <div className="flex items-center space-x-3">
                    {product.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img 
                        src={product.image_url} 
                        alt={product.name} 
                        className="w-10 h-10 object-cover rounded-xl border border-white/10"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-zinc-400 text-xs font-bold">
                        {product.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h4 className="text-xs font-bold text-white leading-snug">{product.name}</h4>
                      <p className="text-[10px] text-zinc-500 uppercase font-semibold">{product.category}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Success %</span>
                      <span className="text-xs font-bold text-zinc-200">{product.success_probability}%</span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Decision</span>
                      <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-md border ${getRecBadge(product.recommendation)}`}>
                        {product.recommendation}
                      </span>
                    </div>

                    <Link 
                      href={`/content-generator?productId=${product.id}`}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"
                      title="View Social Copy"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Quick Actions & Marketing Content Clipboard (takes 1/3 space) */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm px-1">Quick Actions</h3>
            <div className="glass-card rounded-2xl border-white/5 p-4 grid gap-2.5">
              <Link 
                href="/shark-tank"
                className="flex items-center justify-between p-3 bg-white/5 hover:bg-fuchsia-500/10 border border-white/5 hover:border-fuchsia-500/30 rounded-xl transition-all group"
              >
                <div>
                  <span className="font-semibold text-xs text-zinc-200 block group-hover:text-white">Validate Product</span>
                  <span className="text-[10px] text-zinc-500 block">Run AI Shark Tank audit</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-fuchsia-500 transition-colors" />
              </Link>

              <Link 
                href="/content-generator"
                className="flex items-center justify-between p-3 bg-white/5 hover:bg-fuchsia-500/10 border border-white/5 hover:border-fuchsia-500/30 rounded-xl transition-all group"
              >
                <div>
                  <span className="font-semibold text-xs text-zinc-200 block group-hover:text-white">Generate Copy</span>
                  <span className="text-[10px] text-zinc-500 block">Create WhatsApp & Insta ads</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-fuchsia-500 transition-colors" />
              </Link>

              <Link 
                href="/growth-simulator"
                className="flex items-center justify-between p-3 bg-white/5 hover:bg-fuchsia-500/10 border border-white/5 hover:border-fuchsia-500/30 rounded-xl transition-all group"
              >
                <div>
                  <span className="font-semibold text-xs text-zinc-200 block group-hover:text-white">Simulate Growth</span>
                  <span className="text-[10px] text-zinc-500 block">Calculate revenue & margins</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-fuchsia-500 transition-colors" />
              </Link>
            </div>
          </div>

          {/* Recent Marketing Content Preview */}
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm px-1">Campaign Center</h3>
            <div className="glass-card rounded-2xl border-white/5 p-5 space-y-4">
              {latestProduct && latestProduct.whatsapp_message ? (
                <>
                  <div className="flex justify-between items-center border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-medium">WhatsApp Broadcast Campaign</span>
                      <span className="font-bold text-xs text-white truncate max-w-[150px] block mt-0.5">{latestProduct.name}</span>
                    </div>
                    <CopyButton text={latestProduct.whatsapp_message} />
                  </div>
                  <div className="p-3 bg-black/40 border border-white/5 rounded-xl font-mono text-[10px] leading-relaxed text-zinc-400 overflow-y-auto max-h-36 whitespace-pre-wrap">
                    {latestProduct.whatsapp_message}
                  </div>
                  <div className="pt-1">
                    <Link 
                      href="/content-generator"
                      className="text-[10px] font-semibold text-fuchsia-400 hover:text-white flex items-center justify-center gap-1.5 border border-white/5 hover:border-white/20 bg-white/5 rounded-xl py-2 transition-all"
                    >
                      <span>Campaign Copywriter Hub</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </>
              ) : (
                <div className="text-center py-6 text-zinc-500 space-y-3">
                  <MessageSquare className="w-8 h-8 text-zinc-600 mx-auto" />
                  <p className="text-[10px] max-w-[200px] mx-auto leading-relaxed">
                    No marketing campaigns generated yet. Audit a product in the Shark Tank to generate copies.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
