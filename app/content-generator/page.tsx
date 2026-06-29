'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, MessageSquare, Tag, FileText, RefreshCw, AlertCircle, Share2, Globe, Layout, Image as ImageIcon, CheckCircle, Smartphone, Camera, ArrowRight, Activity, Link as LinkIcon, DollarSign, TrendingUp } from 'lucide-react'
import { getProducts, regenerateMarketingContent } from '@/lib/actions/products'
import CopyButton from '@/components/CopyButton'
import { Product } from '@/types'
import MarketingCreative from '@/components/MarketingCreative'

function ContentGeneratorContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialProductId = searchParams.get('productId')

  const [products, setProducts] = useState<Product[]>([])
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProductId || '')
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [error, setError] = useState<string | null>(null)
  
  // Platform Tabs
  const [activeTab, setActiveTab] = useState<'instagram' | 'whatsapp' | 'facebook' | 'banner' | 'story' | 'poster'>('instagram')

  const loadingSteps = [
    '✓ Product Imported',
    '✓ Analyzing Product',
    '✓ Generating Marketing Strategy',
    '✓ Designing Creatives',
    '✓ Generating Captions',
    '✓ Preparing Social Assets',
    '✓ Ready To Download'
  ]

  useEffect(() => {
    loadProducts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (products.length > 0 && selectedProductId) {
      const match = products.find(p => p.id === selectedProductId)
      if (match) {
        setCurrentProduct(match)
        router.replace(`?productId=${match.id}`, { scroll: false })
      }
    } else {
      setCurrentProduct(null)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProductId, products])

  // Step rotator during load
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (loading) {
      timer = setInterval(() => {
        setStepIndex((prev) => {
          if (prev < loadingSteps.length - 1) return prev + 1
          return prev
        })
      }, 1000)
    } else {
      setStepIndex(0)
    }
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, loadingSteps.length])

  const loadProducts = async () => {
    try {
      const list = await getProducts()
      setProducts(list)
      if (list.length > 0 && !selectedProductId) {
        setSelectedProductId(list[0].id)
      }
    } catch (err) {
      console.error('Failed to load products:', err)
    }
  }

  const handleGenerate = async () => {
    if (!selectedProductId || loading) return
    setLoading(true)
    setError(null)
    setStepIndex(0)

    try {
      const updated = await regenerateMarketingContent(selectedProductId)
      setProducts(prev => prev.map(p => p.id === selectedProductId ? updated : p))
      setCurrentProduct(updated)
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate content. Please try again.'
      setError(errorMsg)
    } finally {
      // Keep it loading visually on the last step for a second so user sees 'Ready'
      setTimeout(() => setLoading(false), 1000)
    }
  }

  const tabs = [
    { id: 'instagram', label: 'Instagram', icon: Camera },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
    { id: 'facebook', label: 'Facebook', icon: Globe },
    { id: 'banner', label: 'Web Banner', icon: Layout },
    { id: 'story', label: 'Story', icon: Smartphone },
    { id: 'poster', label: 'Poster', icon: ImageIcon }
  ] as const

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-fuchsia-500" />
            AI Creative Studio
          </h2>
          <p className="text-sm text-zinc-400 mt-2 font-medium">
            Your all-in-one Canva + ChatGPT + Meta Ads Manager for explosive social growth.
          </p>
        </div>
      </div>

      {/* Select Box - Top Auto Loading Section */}
      <div className="glass-card rounded-3xl p-6 border-white/5 relative overflow-hidden bg-gradient-to-r from-neutral-900 to-zinc-950 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          
          <div className="flex-1 w-full flex flex-col md:flex-row gap-6 items-center">
            {currentProduct && (
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-black shrink-0 border border-white/10 hidden md:block relative shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={currentProduct.image_url || ''} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase tracking-wider">{currentProduct.category}</span>
              </div>
            )}
            <div className="w-full md:w-auto">
              <label className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest pl-1 mb-2 block flex items-center gap-2">
                <LinkIcon className="w-3 h-3" /> Linked Product Source
              </label>
              {products.length === 0 ? (
                <div className="text-xs text-zinc-500 pl-1 p-3 bg-white/5 rounded-xl border border-white/5">No products available. Visit Shark Tank first.</div>
              ) : (
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full sm:w-96 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-fuchsia-500 transition-colors shadow-inner"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} - ₹{p.selling_price}</option>
                  ))}
                </select>
              )}
            </div>
            
            {currentProduct && (
              <div className="flex gap-4 items-center mt-2 md:mt-6 whitespace-nowrap">
                <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl flex items-center gap-3">
                  <Activity className="w-5 h-5 text-emerald-400" />
                  <div>
                    <span className="text-[9px] text-emerald-400 font-black uppercase tracking-wider block">Success Score</span>
                    <span className="text-xl font-black text-white">{currentProduct.success_probability}%</span>
                  </div>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-xl flex items-center gap-3 hidden sm:flex">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  <div>
                    <span className="text-[9px] text-purple-400 font-black uppercase tracking-wider block">Demand Score</span>
                    <span className="text-xl font-black text-white">{currentProduct.demand_score}/100</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !selectedProductId}
            className="w-full lg:w-auto bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 disabled:from-zinc-800 disabled:to-zinc-800 text-white font-black text-sm px-8 py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)] flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
          >
            {loading ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
            <span>{loading ? 'Designing Assets...' : 'Generate Campaign'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-center space-x-2 font-medium">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Animated Timeline Loading State */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card rounded-3xl p-12 text-center min-h-[500px] flex flex-col justify-center items-center space-y-12 border-white/5"
          >
            <div className="relative">
              <div className="w-40 h-40 rounded-full border-4 border-dashed border-fuchsia-500/20 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border-4 border-purple-500/20 animate-[spin_7s_linear_infinite_reverse]" />
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse" />
              <Sparkles className="w-12 h-12 text-fuchsia-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>

            <div className="w-full max-w-lg mx-auto space-y-6">
              <div className="space-y-4">
                {loadingSteps.map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0.3 }}
                    animate={{ 
                      opacity: idx <= stepIndex ? 1 : 0.3,
                      scale: idx === stepIndex ? 1.05 : 1,
                      color: idx < stepIndex ? '#34d399' : idx === stepIndex ? '#e879f9' : '#71717a'
                    }}
                    className="flex items-center gap-3 font-bold text-sm justify-center"
                  >
                    {idx < stepIndex ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : idx === stepIndex ? (
                      <RefreshCw className="w-5 h-5 text-fuchsia-400 animate-spin" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-zinc-700" />
                    )}
                    {step}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Content Layout */}
        {!loading && currentProduct && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Creative Gallery - Top Full Width */}
            <div className="glass-card rounded-3xl p-6 border-white/5 bg-gradient-to-br from-neutral-900 to-zinc-950 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-fuchsia-400" />
                  AI Generated Creative Variants
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <MarketingCreative imageUrl={currentProduct.image_url || ''} productName={currentProduct.name} sellingPrice={currentProduct.selling_price} category={currentProduct.category} theme="luxury" />
                  <span className="block text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Luxury Theme</span>
                </div>
                <div className="space-y-2">
                  <MarketingCreative imageUrl={currentProduct.image_url || ''} productName={currentProduct.name} sellingPrice={currentProduct.selling_price} category={currentProduct.category} theme="festival" />
                  <span className="block text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Festival Theme</span>
                </div>
                <div className="space-y-2">
                  <MarketingCreative imageUrl={currentProduct.image_url || ''} productName={currentProduct.name} sellingPrice={currentProduct.selling_price} category={currentProduct.category} theme="minimal" />
                  <span className="block text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Minimal Theme</span>
                </div>
                <div className="space-y-2">
                  <MarketingCreative imageUrl={currentProduct.image_url || ''} productName={currentProduct.name} sellingPrice={currentProduct.selling_price} category={currentProduct.category} theme="social" />
                  <span className="block text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Social Theme</span>
                </div>
              </div>
            </div>

            {/* Platform Tabs & Content Copy */}
            <div className="glass-card rounded-3xl p-6 border-white/5 bg-gradient-to-br from-neutral-900 to-zinc-950 shadow-2xl">
              <div className="flex overflow-x-auto no-scrollbar gap-2 pb-6 mb-6 border-b border-white/5">
                {tabs.map(tab => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as 'instagram' | 'whatsapp' | 'facebook' | 'banner' | 'story' | 'poster')}
                      className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-sm transition-all whitespace-nowrap ${
                        activeTab === tab.id 
                          ? 'bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-[0_0_20px_rgba(217,70,239,0.3)]' 
                          : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Side: Specific Platform Copy */}
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-white flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-emerald-400" />
                    {tabs.find(t => t.id === activeTab)?.label} Copy
                  </h3>
                  
                  <div className="bg-black/40 rounded-2xl p-5 border border-white/5 relative min-h-[150px]">
                    <p className="text-zinc-300 text-sm whitespace-pre-wrap leading-relaxed font-medium">
                      {activeTab === 'instagram' && currentProduct.instagram_caption}
                      {activeTab === 'whatsapp' && currentProduct.whatsapp_message}
                      {activeTab === 'facebook' && currentProduct.facebook_post}
                      {(activeTab === 'banner' || activeTab === 'story' || activeTab === 'poster') && currentProduct.short_ad_copy}
                    </p>
                    <div className="absolute top-4 right-4">
                      <CopyButton 
                        text={
                          (activeTab === 'instagram' ? currentProduct.instagram_caption :
                           activeTab === 'whatsapp' ? currentProduct.whatsapp_message :
                           activeTab === 'facebook' ? currentProduct.facebook_post :
                           currentProduct.short_ad_copy) || ''
                        } 
                      />
                    </div>
                  </div>

                  <div className="bg-fuchsia-500/5 rounded-2xl p-5 border border-fuchsia-500/10 relative">
                    <h4 className="text-[10px] font-black text-fuchsia-400 uppercase tracking-widest mb-2">SEO Hashtags</h4>
                    <p className="text-zinc-300 text-sm font-medium">{currentProduct.hashtags}</p>
                    <div className="absolute top-4 right-4">
                      <CopyButton text={currentProduct.hashtags || ''} />
                    </div>
                  </div>
                </div>

                {/* Right Side: Global Product Copy */}
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-white flex items-center gap-2 mb-4">
                    <Layout className="w-5 h-5 text-purple-400" />
                    Core Product Copy
                  </h3>

                  <div className="bg-black/40 rounded-2xl p-5 border border-white/5 relative">
                    <h4 className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-2">Optimized Description</h4>
                    <p className="text-zinc-300 text-sm leading-relaxed font-medium">{currentProduct.optimized_description}</p>
                    <div className="absolute top-4 right-4">
                      <CopyButton text={currentProduct.optimized_description || ''} />
                    </div>
                  </div>

                  <div className="bg-orange-500/5 rounded-2xl p-5 border border-orange-500/10 relative">
                    <h4 className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-2">Call To Action (CTA)</h4>
                    <p className="text-zinc-300 text-sm font-bold">{currentProduct.call_to_action}</p>
                    <div className="absolute top-4 right-4">
                      <CopyButton text={currentProduct.call_to_action || ''} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ContentGeneratorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-zinc-500">Loading AI Studio...</div>}>
      <ContentGeneratorContent />
    </Suspense>
  )
}
