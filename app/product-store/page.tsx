'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getProducts } from '@/lib/actions/products'
import { Product } from '@/types'
import { 
  Package, TrendingUp, DollarSign, Star, Search, X, 
  Activity, Box, AlertTriangle, ArrowRight, Eye, Heart, 
  BarChart, Sparkles, Zap, Image as ImageIcon, ChevronDown, 
  Grid, List, Filter, ShoppingCart, ShoppingBag, PieChart, Calendar
} from 'lucide-react'
import Link from 'next/link'
import MarketingCreative from '@/components/MarketingCreative'
import { useRouter } from 'next/navigation'

// Counter component
function AnimatedCounter({ value, isCurrency = false }: { value: number, isCurrency?: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    if (start === value) return
    const increment = value / 50
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 20)
    return () => clearInterval(timer)
  }, [value])
  
  if (isCurrency) {
    return <span>{Math.floor(count).toLocaleString('en-IN')}</span>
  }
  return <span>{Math.floor(count).toLocaleString()}</span>
}

export default function ProductStorePage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid'|'list'>('grid')
  
  useEffect(() => {
    async function load() {
      try {
        const data = await getProducts()
        setProducts(data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Aggregate Metrics
  const totalProducts = products.length
  const totalSold = products.reduce((acc, p) => acc + (p.units_sold || 0), 0)
  const totalRevenue = products.reduce((acc, p) => acc + (p.revenue || 0), 0)
  const avgRating = totalProducts > 0 
    ? (products.reduce((acc, p) => acc + (p.rating || 0), 0) / totalProducts).toFixed(1) 
    : 0
  const lowStockCount = products.filter(p => p.stock_left < 20).length

  return (
    <div className="max-w-[1600px] mx-auto space-y-6 relative pb-20 p-2 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-3 tracking-tight">
            Product Store
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            All your analyzed products from AI Shark Tank
          </p>
        </div>

        <div className="flex gap-3">
          <Link 
            href="/shark-tank"
            className="bg-transparent border border-white/10 hover:bg-white/5 text-zinc-300 font-medium text-sm px-5 py-2.5 rounded-xl transition-all flex items-center gap-2"
          >
            Import from Shark Tank
          </Link>
          <Link 
            href="/shark-tank"
            className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(217,70,239,0.3)] flex items-center gap-2"
          >
            + Add New Product
          </Link>
        </div>
      </div>

      {/* Top Metrics - 5 Animated Cards strictly */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Products */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-neutral-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 hover:bg-neutral-800/80 transition-all group">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-blue-500/10 rounded-lg text-blue-500 group-hover:scale-110 transition-transform"><Box className="w-5 h-5" /></div>
            <div>
              <span className="text-xs text-zinc-400 font-medium">Total Products</span>
              <div className="text-2xl font-black text-white mt-1"><AnimatedCounter value={totalProducts} /></div>
            </div>
          </div>
        </motion.div>

        {/* Total Sold */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-neutral-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 hover:bg-neutral-800/80 transition-all group">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 group-hover:scale-110 transition-transform"><ShoppingCart className="w-5 h-5" /></div>
            <div>
              <span className="text-xs text-zinc-400 font-medium">Total Sold</span>
              <div className="text-2xl font-black text-white mt-1 flex items-baseline gap-1"><AnimatedCounter value={totalSold} /> <span className="text-sm font-bold text-zinc-500">Units</span></div>
            </div>
          </div>
        </motion.div>

        {/* Total Revenue */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-neutral-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 hover:bg-neutral-800/80 transition-all group">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 group-hover:scale-110 transition-transform"><TrendingUp className="w-5 h-5" /></div>
            <div>
              <span className="text-xs text-zinc-400 font-medium">Total Revenue</span>
              <div className="text-2xl font-black text-white mt-1">₹<AnimatedCounter value={totalRevenue} isCurrency /></div>
            </div>
          </div>
        </motion.div>

        {/* Average Rating */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-neutral-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 hover:bg-neutral-800/80 transition-all group">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-yellow-500/10 rounded-lg text-yellow-500 group-hover:scale-110 transition-transform"><Star className="w-5 h-5" /></div>
            <div>
              <span className="text-xs text-zinc-400 font-medium">Avg. Rating</span>
              <div className="text-2xl font-black text-white mt-1 flex items-baseline gap-1">{avgRating} <span className="text-sm font-bold text-zinc-500">/ 5</span></div>
            </div>
          </div>
        </motion.div>

        {/* Low Stock */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-neutral-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 hover:bg-neutral-800/80 transition-all group">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 bg-red-500/10 rounded-lg text-red-500 group-hover:scale-110 transition-transform"><Package className="w-5 h-5" /></div>
            <div>
              <span className="text-xs text-zinc-400 font-medium">Low Stock</span>
              <div className="text-2xl font-black text-white mt-1">{lowStockCount}</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toolbar (Search & Filters) */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-neutral-900/50 p-2 border border-white/5 rounded-xl">
        <div className="relative w-full sm:w-[400px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search products by name, category, keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent pl-10 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto no-scrollbar">
          <button className="flex items-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm text-zinc-300 transition-colors whitespace-nowrap">
            All Categories <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm text-zinc-300 transition-colors whitespace-nowrap">
            All Status <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm text-zinc-300 transition-colors whitespace-nowrap">
            Stock Level <ChevronDown className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm text-zinc-300 transition-colors whitespace-nowrap mr-2">
            Sort: Latest <ChevronDown className="w-4 h-4" />
          </button>
          <div className="flex bg-neutral-900 rounded-lg border border-white/5 p-1 shrink-0">
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-fuchsia-600 text-white' : 'text-zinc-500 hover:text-white'}`}>
              <Grid className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-fuchsia-600 text-white' : 'text-zinc-500 hover:text-white'}`}>
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-white/10 border-t-fuchsia-500 rounded-full animate-spin" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-neutral-900 rounded-2xl border border-white/5">
          <ShoppingBag className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">No products found</h3>
          <p className="text-zinc-500 text-sm">Import products from AI Shark Tank to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProducts.map((product) => {
            const successProb = product.success_probability || 0;
            const successColor = successProb >= 80 ? 'text-emerald-400' : successProb >= 50 ? 'text-orange-400' : 'text-red-400';
            const successBg = successProb >= 80 ? 'bg-emerald-500' : successProb >= 50 ? 'bg-orange-500' : 'bg-red-500';
            const recommendationText = successProb >= 80 ? 'Launch' : successProb >= 50 ? 'Moderate Risk' : 'Avoid';
            const recommendationTextHover = successProb >= 80 ? 'Launch' : successProb >= 50 ? 'Consider' : 'Avoid';

            return (
              <motion.div
                key={product.id}
                whileHover={{ y: -2 }}
                className="bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden group hover:border-white/10 transition-all flex flex-col shadow-lg hover:shadow-2xl hover:shadow-black/50"
              >
                <div className="flex gap-4 p-4">
                  {/* Image */}
                  <div className="w-32 h-40 bg-zinc-950 rounded-xl overflow-hidden relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.image_url || ''} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  
                  {/* Details */}
                  <div className="flex-1 min-w-0 py-1">
                    <div className="flex justify-between items-start mb-1">
                      {/* Badge */}
                      {product.is_trending ? (
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 w-max"><Zap className="w-3 h-3" /> Trending</span>
                      ) : product.is_best_seller ? (
                        <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 w-max"><Star className="w-3 h-3" /> Best Seller</span>
                      ) : product.stock_left < 20 ? (
                        <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 w-max"><AlertTriangle className="w-3 h-3" /> Low Stock</span>
                      ) : (
                        <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 w-max">🆕 New Product</span>
                      )}
                    </div>
                    
                    <h3 className="text-white font-bold text-sm truncate leading-tight mt-1">{product.name}</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">{product.category}</p>
                    
                    <div className="flex items-center gap-1 mt-1.5">
                      <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                      <span className="text-xs font-bold text-orange-400">{product.rating}</span>
                      <span className="text-[10px] text-zinc-500">({product.reviews})</span>
                    </div>

                    <div className="mt-2">
                      <span className="text-lg font-black text-white">₹{product.selling_price}</span>
                    </div>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="px-4 pb-2">
                  <div className="grid grid-cols-3 gap-2 py-3 border-t border-b border-white/5">
                    <div className="text-center">
                      <span className="text-[10px] text-zinc-500 block mb-1">Stock Left</span>
                      <span className={`text-sm font-bold ${product.stock_left < 20 ? 'text-red-400' : 'text-emerald-400'}`}>{product.stock_left}</span>
                    </div>
                    <div className="text-center border-l border-white/5">
                      <span className="text-[10px] text-zinc-500 block mb-1">Sold</span>
                      <span className="text-sm font-bold text-white">{product.units_sold}</span>
                    </div>
                    <div className="text-center border-l border-white/5">
                      <span className="text-[10px] text-zinc-500 block mb-1">Revenue</span>
                      <span className="text-sm font-bold text-white">₹{(product.revenue / 100000).toFixed(2)}L</span>
                    </div>
                  </div>
                </div>

                {/* Success Score */}
                <div className="px-4 py-3">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs text-zinc-400">Success Score</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${successProb >= 80 ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : successProb >= 50 ? 'border-orange-500/30 text-orange-400 bg-orange-500/10' : 'border-red-500/30 text-red-400 bg-red-500/10'}`}>
                      {recommendationText}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-bold text-white w-8">{successProb}%</div>
                    <div className="h-1.5 flex-1 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${successBg}`} 
                        style={{ width: `${successProb}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 pt-0 mt-auto flex gap-2">
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-zinc-300 transition-colors border border-white/5"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => router.push(`/content-generator?productId=${product.id}`)}
                    className="flex-1 py-2 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-bold transition-colors border border-fuchsia-500/20 flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3" /> Generate Assets
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Product Detail Drawer (Command Center) */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-neutral-900 border-l border-white/5 z-50 overflow-y-auto shadow-2xl flex flex-col no-scrollbar"
            >
              {/* Drawer Header */}
              <div className="sticky top-0 bg-neutral-900/90 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-between items-center z-20">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="p-1 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-6 space-y-8 flex-1">
                
                {/* Product Header Row */}
                <div className="flex gap-5">
                  <div className="w-32 h-44 rounded-xl bg-zinc-950 overflow-hidden relative shrink-0 border border-white/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={selectedProduct.image_url || ''} alt={selectedProduct.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-1 py-1">
                    <h2 className="text-xl font-bold text-white leading-tight">{selectedProduct.name}</h2>
                    <p className="text-sm text-zinc-500">{selectedProduct.category}</p>
                    
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                      <span className="text-sm font-bold text-orange-400">{selectedProduct.rating}</span>
                      <span className="text-xs text-zinc-500">({selectedProduct.reviews} Reviews)</span>
                    </div>

                    <div className="mt-3">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`}>Launch</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm text-zinc-400">Success Score</span>
                      <span className="text-sm font-bold text-emerald-400">{selectedProduct.success_probability || 0}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-1">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${selectedProduct.success_probability || 0}%` }} />
                    </div>
                  </div>
                </div>

                {/* Price & Stats Table */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><DollarSign className="w-4 h-4" /> Price</span>
                    <span className="text-white font-bold">₹{selectedProduct.selling_price}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><Activity className="w-4 h-4" /> Cost Price</span>
                    <span className="text-white font-bold">₹{selectedProduct.cost_price}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><PieChart className="w-4 h-4" /> Profit Margin</span>
                    <span className="text-emerald-400 font-bold">{Math.round(((selectedProduct.selling_price - selectedProduct.cost_price) / selectedProduct.selling_price) * 100)}.%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><Package className="w-4 h-4" /> Stock Left</span>
                    <span className="text-emerald-400 font-bold">{selectedProduct.stock_left} Units</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><ShoppingCart className="w-4 h-4" /> Total Sold</span>
                    <span className="text-orange-400 font-bold">{selectedProduct.units_sold.toLocaleString()} Units</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Total Revenue</span>
                    <span className="text-white font-bold">₹{(selectedProduct.revenue).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><Eye className="w-4 h-4" /> Views</span>
                    <span className="text-white font-bold">{selectedProduct.views.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><Heart className="w-4 h-4" /> Wishlist</span>
                    <span className="text-white font-bold">2,130</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400 flex items-center gap-2"><Calendar className="w-4 h-4" /> Added On</span>
                    <span className="text-zinc-500 font-medium">24 May 2025</span>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-fuchsia-900/10 border border-fuchsia-500/20 rounded-xl p-4">
                  <h4 className="text-sm font-bold text-fuchsia-400 flex items-center gap-2 mb-2"><Sparkles className="w-4 h-4" /> AI Recommendation</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    This product has excellent potential! Demand is high and competition is moderate. Recommended to launch and scale.
                  </p>
                </div>

                {/* Generated Marketing Assets */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-bold text-white">Generated Marketing Assets</h4>
                    <Link href={`/content-generator?productId=${selectedProduct.id}`} className="text-xs font-bold text-fuchsia-400 hover:text-fuchsia-300">View All</Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="space-y-1.5">
                      <div className="bg-zinc-800 rounded-lg overflow-hidden border border-white/5">
                        <MarketingCreative imageUrl={selectedProduct.image_url || ''} productName={selectedProduct.name} sellingPrice={selectedProduct.selling_price} category={selectedProduct.category} theme="social" />
                      </div>
                      <span className="block text-center text-[10px] text-zinc-400">Instagram Post</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="bg-zinc-800 rounded-lg overflow-hidden border border-white/5">
                        <MarketingCreative imageUrl={selectedProduct.image_url || ''} productName={selectedProduct.name} sellingPrice={selectedProduct.selling_price} category={selectedProduct.category} theme="festival" />
                      </div>
                      <span className="block text-center text-[10px] text-zinc-400">WhatsApp Post</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="bg-zinc-800 rounded-lg overflow-hidden border border-white/5">
                        <MarketingCreative imageUrl={selectedProduct.image_url || ''} productName={selectedProduct.name} sellingPrice={selectedProduct.selling_price} category={selectedProduct.category} theme="minimal" />
                      </div>
                      <span className="block text-center text-[10px] text-zinc-400">Facebook Post</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="bg-zinc-800 rounded-lg overflow-hidden border border-white/5">
                        <MarketingCreative imageUrl={selectedProduct.image_url || ''} productName={selectedProduct.name} sellingPrice={selectedProduct.selling_price} category={selectedProduct.category} theme="luxury" />
                      </div>
                      <span className="block text-center text-[10px] text-zinc-400">Story</span>
                    </div>
                  </div>
                </div>
                
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-4 border-t border-white/5 bg-neutral-900 flex gap-3 sticky bottom-0">
                <button className="flex-1 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-sm font-bold text-white transition-colors border border-white/5">
                  Edit Product
                </button>
                <button onClick={() => router.push(`/content-generator?productId=${selectedProduct.id}`)} className="flex-1 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-sm font-bold text-white transition-colors">
                  Generate Assets
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
