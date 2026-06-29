'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ShieldCheck, AlertTriangle, XCircle, Upload, AlertCircle, CheckCircle2, TrendingUp, Users, MapPin, Calendar, Activity, Info, BarChart2 } from 'lucide-react'
import { analyzeProduct, storeProduct } from '@/lib/actions/products'
import { analyzeProductImage } from '@/lib/actions/vision'
import { uploadImage } from '@/lib/actions/storage'
import { useRouter } from 'next/navigation'
import { Product } from '@/types'

// Counter component
function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    if (start === value) return
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= value) clearInterval(timer)
    }, 15)
    return () => clearInterval(timer)
  }, [value])
  return <span>{count}</span>
}

export default function SharkTankPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [error, setError] = useState<string | null>(null)
  
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  
  const [validationResult, setValidationResult] = useState<Product | null>(null)
  const [isStoring, setIsStoring] = useState(false)
  const [stockQuantity, setStockQuantity] = useState<string>('')
  const [costPriceInput, setCostPriceInput] = useState<string>('')

  const loadingSteps = [
    'Analyzing Product Image...',
    'Detecting Category & Extracting Keywords...',
    'Estimating Sourcing Costs...',
    'Analyzing Market Demand & Competition...',
    'Calculating Profitability Margins...',
    'Generating Growth Strategy...'
  ]

  // Rotate loading steps
  useEffect(() => {
    let timer: NodeJS.Timeout
    if (loading) {
      timer = setInterval(() => {
        setStepIndex((prev) => {
          if (prev < loadingSteps.length - 1) return prev + 1
          return prev
        })
      }, 1500)
    } else {
      setStepIndex(0)
    }
    return () => clearInterval(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, loadingSteps.length])

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
    setLoading(true)
    setError(null)
    setValidationResult(null)

    try {
      const formData = new FormData()
      formData.append('image', file)
      const visionData = await analyzeProductImage(formData)

      const imageUrl = await uploadImage(file)

      const result = await analyzeProduct({
        name: visionData.name,
        category: visionData.category,
        description: visionData.description,
        costPrice: visionData.estimated_cost_price || 250,
        sellingPrice: visionData.suggested_selling_price || 599,
        imageUrl: imageUrl
      })

      setValidationResult(result)
      setCostPriceInput(result.cost_price.toString())
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again with a different image.')
    } finally {
      setLoading(false)
    }
  }

  const handleStoreProduct = async () => {
    if (!validationResult) return
    if (!stockQuantity || parseInt(stockQuantity) <= 0) {
      setError('Please enter a valid Initial Stock Quantity greater than 0.')
      return
    }
    if (!costPriceInput || parseInt(costPriceInput) < 0) {
      setError('Please enter a valid Cost Price.')
      return
    }
    setIsStoring(true)
    setError(null)
    try {
      const initial = parseInt(stockQuantity)
      // Recalculate demo units_sold so it doesn't exceed initial_stock
      const safeUnitsSold = Math.min(validationResult.units_sold || 0, Math.floor(initial * 0.8)) // Max 80% sold for demo purposes
      
      const productToStore: Product = {
        ...validationResult,
        cost_price: parseInt(costPriceInput),
        initial_stock: initial,
        units_sold: safeUnitsSold,
        stock_left: initial - safeUnitsSold
      }
      await storeProduct(productToStore)
      router.push('/product-store')
    } catch (err) {
      console.error(err)
      setError('Failed to store product.')
      setIsStoring(false)
    }
  }

  const getScoreColor = (score: number | null) => {
    if (!score) return 'text-white'
    if (score >= 80) return 'text-emerald-400'
    if (score >= 50) return 'text-purple-400'
    return 'text-fuchsia-500'
  }

  const getScoreColorHex = (score: number | null) => {
    if (!score) return '#ffffff'
    if (score >= 80) return '#10b981'
    if (score >= 50) return '#c084fc'
    return '#d946ef'
  }

  const getProgressColor = (score: number | null) => {
    if (!score) return 'bg-white'
    if (score >= 80) return 'bg-emerald-500'
    if (score >= 50) return 'bg-purple-500'
    return 'bg-fuchsia-500'
  }

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-fuchsia-500" />
            AI Shark Tank Dashboard
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Premium market viability analysis for your upcoming products.
          </p>
        </div>

        {validationResult && (
          <div className="flex items-center gap-4">
            <button
              onClick={handleStoreProduct}
              disabled={isStoring || !stockQuantity || !costPriceInput}
              className="w-full sm:w-auto bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold text-sm px-6 py-3 rounded-xl flex items-center justify-center space-x-2 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transform hover:-translate-y-0.5"
            >
              {isStoring ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  <span>Saving to Store...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit & Store Product</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card rounded-3xl p-8 text-center min-h-[400px] flex flex-col justify-center items-center space-y-8"
          >
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-fuchsia-500 animate-spin" />
              <div className="absolute inset-4 rounded-full border-b-2 border-l-2 border-purple-500 animate-spin" style={{ animationDirection: 'reverse' }} />
              <Sparkles className="w-8 h-8 text-fuchsia-500 absolute top-8 left-8 animate-pulse" />
            </div>

            <div className="space-y-3">
              <motion.h4 
                key={stepIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-lg font-bold text-white"
              >
                {loadingSteps[stepIndex]}
              </motion.h4>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">Running twin diagnostics</p>
            </div>

            <div className="flex space-x-2 pt-2">
              {loadingSteps.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx <= stepIndex ? 'bg-fuchsia-500 w-8' : 'bg-white/10 w-4'
                  }`} 
                />
              ))}
            </div>
          </motion.div>
        )}

        {!loading && !validationResult && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-3xl border-white/5 p-12 flex flex-col items-center justify-center min-h-[400px]"
          >
            {error && (
              <div className="mb-6 w-full max-w-md p-4 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl text-fuchsia-400 text-sm flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <label className="flex flex-col items-center justify-center w-80 h-80 border-2 border-dashed border-white/20 hover:border-fuchsia-500/50 rounded-3xl cursor-pointer bg-white/5 transition-all text-zinc-500 hover:text-fuchsia-400 hover:bg-white/10 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Upload className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
              <span className="text-base font-bold uppercase tracking-wider text-white">Upload Product</span>
              <span className="text-xs mt-2 max-w-[200px] text-center opacity-70">JPEG, PNG, WebP supported</span>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
          </motion.div>
        )}

        {!loading && validationResult && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-12 gap-6"
          >
            {/* LEFT COLUMN: Product Profile */}
            <div className="lg:col-span-3 space-y-6 flex flex-col">
              <div className="glass-card rounded-3xl p-5 border-white/5 flex-1 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
                
                <div className="w-full aspect-square rounded-2xl bg-black overflow-hidden border border-white/10 mb-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={validationResult.image_url || imagePreview || ''} alt="Product" className="w-full h-full object-cover" />
                </div>
                
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-fuchsia-400 uppercase tracking-wide inline-block mb-3">
                  {validationResult.category}
                </span>
                
                <h3 className="text-xl font-bold text-white leading-tight mb-2">{validationResult.name}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6">{validationResult.description}</p>
                
                <div className="space-y-3 p-4 bg-black/40 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500 font-medium">Cost Price (₹)</span>
                    <input
                      type="number"
                      min="0"
                      value={costPriceInput}
                      onChange={(e) => setCostPriceInput(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-md text-white font-bold text-sm focus:outline-none focus:border-fuchsia-500 w-20 text-right px-2 py-1"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500 font-medium">Initial Stock Qty</span>
                    <input
                      type="number"
                      min="1"
                      value={stockQuantity}
                      onChange={(e) => setStockQuantity(e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-md text-white font-bold text-sm focus:outline-none focus:border-fuchsia-500 w-20 text-right px-2 py-1"
                    />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500 font-medium">Selling Price</span>
                    <span className="text-sm font-bold text-emerald-400">₹{validationResult.selling_price}</span>
                  </div>
                  <div className="h-px bg-white/5 my-2" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Profit Margin</span>
                    <span className="text-sm font-bold text-emerald-500">
                      {Math.round(((validationResult.selling_price - (parseInt(costPriceInput) || 0)) / validationResult.selling_price) * 100)}%
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span className="text-[10px] text-fuchsia-400 uppercase font-bold tracking-wider">AI Inventory Suggestion</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {(validationResult.success_probability ?? 0) > 80 
                      ? "High confidence. Recommended initial stock: 100-200 units to capture immediate demand and maximize your profit margin."
                      : (validationResult.success_probability ?? 0) > 50
                      ? "Moderate confidence. Recommended initial stock: 30-50 units. Test the market first to mitigate risk before placing a larger bulk order."
                      : "High risk profile. Recommended initial stock: 10-20 units. Verify actual market demand and run limited ad tests before scaling up."}
                  </p>
                </div>
              </div>
            </div>

            {/* CENTER COLUMN: Analysis Breakdown */}
            <div className="lg:col-span-5 space-y-6 flex flex-col">
              <div className="glass-card rounded-3xl p-6 border-white/5 flex-1 relative overflow-hidden bg-gradient-to-br from-neutral-900 via-zinc-950 to-neutral-950">
                <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-8">
                  <BarChart2 className="w-4 h-4 text-purple-400" />
                  Analysis Breakdown
                </h4>

                {/* Circular Score */}
                <div className="flex flex-col items-center justify-center mb-8">
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 144 144">
                      <circle cx="72" cy="72" r="62" className="stroke-white/5 fill-transparent" strokeWidth="12" />
                      <motion.circle
                        cx="72" cy="72" r="62" className="fill-transparent" strokeWidth="12"
                        strokeDasharray={2 * Math.PI * 62}
                        initial={{ strokeDashoffset: 2 * Math.PI * 62 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 62 * (1 - (validationResult.success_probability || 0) / 100) }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        stroke={getScoreColorHex(validationResult.success_probability)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center flex flex-col items-center">
                      <span className={`text-5xl font-black ${getScoreColor(validationResult.success_probability)}`}>
                        <AnimatedCounter value={validationResult.success_probability || 0} />%
                      </span>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mt-1">Success Score</span>
                    </div>
                  </div>
                </div>

                {/* Progress Bars */}
                <div className="space-y-5 px-2">
                  {[
                    { label: 'Market Demand', score: validationResult.demand_score },
                    { label: 'Profit Potential', score: validationResult.profit_score },
                    { label: 'Competition Ease', score: 100 - (validationResult.competition_score || 0) } // Invert competition for positive scale
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="flex justify-between items-end mb-1.5">
                        <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">{metric.label}</span>
                        <span className={`text-sm font-bold ${getScoreColor(metric.score)}`}>{metric.score}/100</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <motion.div 
                          className={`h-full rounded-full ${getProgressColor(metric.score)}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.score}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5">
                  <div className="bg-white/5 rounded-2xl p-4">
                    <TrendingUp className="w-4 h-4 text-fuchsia-400 mb-2" />
                    <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block mb-1">Seasonal Trend</span>
                    <span className="text-sm font-bold text-white leading-tight">{validationResult.seasonal_trend}</span>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-4">
                    <Users className="w-4 h-4 text-emerald-400 mb-2" />
                    <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block mb-1">Target Audience</span>
                    <span className="text-sm font-bold text-white leading-tight">{validationResult.target_audience_fit}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Market Insights */}
            <div className="lg:col-span-4 space-y-6 flex flex-col">
              {/* Recommendation Card */}
              <div className="glass-card rounded-3xl p-6 border-white/5 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 ${getProgressColor(validationResult.success_probability)}`} />
                <h4 className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-2">AI Verdict</h4>
                <div className="flex items-center space-x-3 mb-4">
                  {validationResult.recommendation === 'Launch' ? <ShieldCheck className="w-8 h-8 text-emerald-400" /> :
                   validationResult.recommendation === 'Avoid' ? <XCircle className="w-8 h-8 text-fuchsia-500" /> :
                   <AlertTriangle className="w-8 h-8 text-purple-400" />}
                  <span className={`text-2xl font-black uppercase ${getScoreColor(validationResult.success_probability)}`}>
                    {validationResult.recommendation}
                  </span>
                </div>
                <p className="text-sm text-zinc-300 font-medium leading-relaxed">
                  {validationResult.risk_analysis}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card rounded-2xl p-4 border-white/5 bg-gradient-to-br from-white/5 to-transparent">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block mb-1">Growth Potential</span>
                  <span className="text-lg font-bold text-white">{validationResult.growth_potential}</span>
                </div>
                <div className="glass-card rounded-2xl p-4 border-white/5 bg-gradient-to-br from-white/5 to-transparent">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block mb-1">Expected Conversion</span>
                  <span className="text-lg font-bold text-emerald-400">{validationResult.expected_conversion_rate}</span>
                </div>
              </div>

              {/* Insights List */}
              <div className="glass-card rounded-3xl p-6 border-white/5 flex-1">
                <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-6">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Market Insights
                </h4>
                
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 mt-0.5"><MapPin className="w-3.5 h-3.5" /></div>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block">Best Selling Regions</span>
                      <span className="text-sm font-medium text-zinc-200">{validationResult.best_selling_regions}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400 mt-0.5"><Calendar className="w-3.5 h-3.5" /></div>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block">Festivals / Seasons</span>
                      <span className="text-sm font-medium text-zinc-200">{validationResult.festival_recommendations}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 mt-0.5"><Sparkles className="w-3.5 h-3.5" /></div>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider block">Suggested Strategy</span>
                      <span className="text-sm font-medium text-zinc-200 leading-tight block mt-0.5">{validationResult.suggested_marketing_strategy}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-2xl">
                  <span className="text-[10px] text-fuchsia-400 uppercase font-bold tracking-wider block mb-1 flex items-center gap-1.5">
                    <Info className="w-3 h-3" />
                    Expected Monthly Revenue
                  </span>
                  <span className="text-xl font-bold text-white">{validationResult.expected_monthly_revenue}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
