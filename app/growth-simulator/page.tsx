'use strict'
'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, Sparkles, RefreshCw, AlertCircle, Calendar, BarChart2 } from 'lucide-react'
import { runSimulation, getSimulations } from '@/lib/actions/simulations'
import { GrowthSimulation } from '@/types'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

export default function GrowthSimulatorPage() {
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [simulations, setSimulations] = useState<GrowthSimulation[]>([])
  const [error, setError] = useState<string | null>(null)
  const [latestSim, setLatestSim] = useState<GrowthSimulation | null>(null)
  const [categoryInput, setCategoryInput] = useState('')

  useEffect(() => {
    setMounted(true)
    loadSimulations()
  }, [])

  const loadSimulations = async () => {
    try {
      const data = await getSimulations()
      setSimulations(data)
      if (data.length > 0) {
        setLatestSim(data[0])
      }
    } catch (err) {
      console.error('Failed to load simulations:', err)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const budget = Number(formData.get('budget'))
    const inventory = Number(formData.get('inventory'))
    const currentRevenue = Number(formData.get('current_revenue'))
    const category = categoryInput

    if (!budget || !inventory || !currentRevenue || !category) {
      setError('All fields are required.')
      setLoading(false)
      return
    }

    try {
      const data = await runSimulation({
        budget,
        inventory,
        currentMonthlyRevenue: currentRevenue,
        category
      })

      // Simulate a small delay for premium feels
      setTimeout(() => {
        setLatestSim(data)
        setSimulations(prev => [data, ...prev])
        setLoading(false)
      }, 1200)

    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Simulation run failed. Please try again.'
      setError(errorMsg)
      setLoading(false)
    }
  }

  // Prepping chart data
  const chartData = latestSim ? [
    { name: 'Current', Revenue: latestSim.current_monthly_revenue, Profit: 0 },
    { name: 'Projection', Revenue: latestSim.forecast_revenue, Profit: latestSim.forecast_profit }
  ] : [
    { name: 'Current', Revenue: 15000, Profit: 0 },
    { name: 'Projection', Revenue: 38000, Profit: 12000 }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Info */}
      <div>
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-fuchsia-500" />
          Seller Growth Simulator
        </h2>
        <p className="text-xs text-zinc-500 mt-1">
          Simulate investments, forecast expected revenues, and retrieve custom co-founder operational guidance.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Form Column (Left 1/3) */}
        <div className="md:col-span-1">
          <div className="glass-card rounded-3xl border-white/5 p-5 space-y-4">
            <h3 className="font-bold text-white text-xs px-1">Simulation Input</h3>

            {error && (
              <div className="p-2.5 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl text-fuchsia-400 text-[10px] flex items-center space-x-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] text-zinc-400 uppercase font-semibold pl-1">Investment Budget (₹)</label>
                <input
                  name="budget"
                  type="number"
                  required
                  min="500"
                  placeholder="e.g. 10000"
                  className="w-full glass-input px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-zinc-400 uppercase font-semibold pl-1">Target Inventory Units</label>
                <input
                  name="inventory"
                  type="number"
                  required
                  min="5"
                  placeholder="e.g. 50"
                  className="w-full glass-input px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-zinc-400 uppercase font-semibold pl-1">Current Monthly Revenue (₹)</label>
                <input
                  name="current_revenue"
                  type="number"
                  required
                  min="0"
                  placeholder="e.g. 20000"
                  className="w-full glass-input px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-zinc-400 uppercase font-semibold pl-1">
                  Category
                </label>
                <input
                  name="category"
                  type="text"
                  required
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value)}
                  placeholder="e.g. Western Wear"
                  className="w-full glass-input px-3 py-2 text-xs text-white focus:ring-1 focus:ring-fuchsia-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold text-xs py-3 rounded-xl transition-all duration-200 flex items-center justify-center space-x-1.5 cursor-pointer shadow-lg shadow-fuchsia-600/10 mt-2"
              >
                {loading ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Run Simulation</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Results Column (Right 2/3) */}
        <div className="md:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loader"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="glass-card rounded-3xl p-6 text-center min-h-[300px] flex flex-col justify-center items-center space-y-4 border-white/5"
              >
                <BarChart2 className="w-8 h-8 text-fuchsia-500 animate-pulse" />
                <div>
                  <h4 className="text-xs font-bold text-zinc-200 animate-pulse">Running Growth Forecasting Models...</h4>
                  <p className="text-[9px] text-zinc-500 uppercase tracking-wider mt-1">Simulating sales turnover ratios</p>
                </div>
              </motion.div>
            ) : latestSim ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Score Cards Row */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                    <span className="text-[9px] text-zinc-500 uppercase font-semibold">Projected Revenue</span>
                    <p className="text-base font-bold text-white mt-1">₹{Number(latestSim.forecast_revenue).toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                    <span className="text-[9px] text-zinc-500 uppercase font-semibold">Projected Profit</span>
                    <p className="text-base font-bold text-emerald-400 mt-1">₹{Number(latestSim.forecast_profit).toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                    <span className="text-[9px] text-zinc-500 uppercase font-semibold">Growth Potential</span>
                    <p className="text-base font-bold text-fuchsia-400 mt-1">+{latestSim.growth_potential}%</p>
                  </div>
                </div>

                {/* Chart Box */}
                <div className="p-5 glass-card rounded-3xl border-white/10 bg-black/30">
                  <h4 className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-4">Growth Projection Chart</h4>
                  <div className="h-48 w-full">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ff4766" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#ff4766" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                          <XAxis dataKey="name" stroke="#52525b" fontSize={10} />
                          <YAxis stroke="#52525b" fontSize={10} />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#121214', 
                              borderColor: 'rgba(255,255,255,0.1)',
                              borderRadius: '0.75rem',
                              fontSize: '11px',
                              color: '#fff'
                            }} 
                          />
                          <Area type="monotone" dataKey="Revenue" stroke="#ff4766" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                          <Area type="monotone" dataKey="Profit" stroke="#10b981" fillOpacity={1} fill="url(#colorProf)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* AI Advice Card */}
                <div className="p-5 bg-white/5 border border-white/5 rounded-3xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-600/5 rounded-full blur-2xl" />
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">AI Operations Advice</span>
                  <p className="text-xs text-zinc-300 leading-relaxed mt-2 whitespace-pre-line font-medium">
                    {latestSim.business_advice}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="glass-card rounded-3xl p-8 text-center text-zinc-500 space-y-4 border-white/5">
                <BarChart2 className="w-10 h-10 text-zinc-600 mx-auto" />
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">No Simulation Executed</h4>
                  <p className="text-[10px] text-zinc-500 max-w-[240px] mx-auto mt-1">
                    Input your capital budget and stocking targets to see growth forecasts and net profit margins.
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Previous History List */}
      {simulations && (simulations as GrowthSimulation[]).length > 0 && (
        <div className="space-y-4">
          <h3 className="font-bold text-white text-sm px-1">Simulation History</h3>
          <div className="glass-card rounded-3xl border-white/5 overflow-hidden divide-y divide-white/5">
            {(simulations as GrowthSimulation[]).slice(0, 5).map((sim) => (
              <div 
                key={sim.id} 
                onClick={() => setLatestSim(sim)}
                className="p-4 flex items-center justify-between hover:bg-white/5 transition-all cursor-pointer"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Investment: ₹{Number(sim.budget).toLocaleString()}</h4>
                    <p className="text-[10px] text-zinc-500 uppercase font-semibold">{sim.category} • {sim.inventory} units</p>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Forecast Profit</span>
                    <span className="text-xs font-bold text-emerald-400">₹{Number(sim.forecast_profit).toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 uppercase font-semibold block">Growth</span>
                    <span className="text-xs font-bold text-fuchsia-400">+{sim.growth_potential}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
