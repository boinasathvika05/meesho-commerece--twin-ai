'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle, Loader2, ShieldCheck, Download, Zap } from 'lucide-react'
import { connectSellerAccount } from '@/lib/actions/metrics'

export default function ConnectSellerPage() {
  const router = useRouter()
  const [step, setStep] = useState(-1) // -1 is input state
  const [storeUrl, setStoreUrl] = useState('')
  const [error, setError] = useState<string | null>(null)
  
  const startConnection = (e: React.FormEvent) => {
    e.preventDefault()
    if (!storeUrl.includes('meesho.com')) {
      setError('Please enter a valid Meesho store URL (e.g., meesho.com/your-store)')
      return
    }
    setError(null)
    setStep(0)
    
    // Sequence of loading steps
    setTimeout(() => setStep(1), 2000) // Connecting to Meesho API
    setTimeout(() => setStep(2), 4500) // Authenticating Profile
    setTimeout(() => setStep(3), 7000) // Downloading Historical Orders & Reviews
      setTimeout(async () => {
        setStep(4) // Generating AI Context
        await connectSellerAccount()
        setTimeout(() => {
          setStep(5) // Success
          setTimeout(() => {
            router.push('/dashboard')
          }, 2000)
        }, 1500)
      }, 9500)

    // Clear timers if component unmounts (requires saving to ref in a real app, but this is fine for mock)
  }

  const steps = [
    { text: 'Connecting to Meesho Intelligence API...', icon: Zap },
    { text: 'Authenticating Seller Profile...', icon: ShieldCheck },
    { text: 'Syncing Historical Orders & Revenue Data...', icon: Download },
    { text: 'Building AI Context Matrix...', icon: Loader2 },
    { text: 'Connection Successful! Redirecting...', icon: CheckCircle }
  ]

  return (
    <div className="min-h-[80vh] flex items-center justify-center relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="glass-card rounded-3xl border-white/10 p-8 md:p-12 w-full max-w-xl relative overflow-hidden text-center z-10">
        
        <div className="w-20 h-20 bg-gradient-to-tr from-fuchsia-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto shadow-2xl shadow-fuchsia-500/20 mb-8 relative">
          <span className="text-white font-black text-3xl">M</span>
          {step < 5 && (
            <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-ping" />
          )}
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">Connecting Seller Account</h1>
        <p className="text-zinc-400 text-sm mb-10 max-w-md mx-auto leading-relaxed">
          We are securely linking your Meesho seller history to power the AI Twin with your real business metrics.
        </p>

        {step === -1 ? (
          <form onSubmit={startConnection} className="max-w-sm mx-auto space-y-4">
            <div className="text-left">
              <label className="text-sm text-zinc-400 mb-2 block">Meesho Store URL</label>
              <input 
                type="url" 
                value={storeUrl}
                onChange={(e) => setStoreUrl(e.target.value)}
                placeholder="https://www.meesho.com/your-store" 
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-fuchsia-500/50 transition-colors"
                required
              />
              {error && <p className="text-fuchsia-400 text-xs mt-2">{error}</p>}
            </div>
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity"
            >
              Analyze & Connect
            </button>
          </form>
        ) : (
          <div className="space-y-4 max-w-sm mx-auto text-left">
          {steps.map((s, idx) => {
            const isActive = step === idx
            const isCompleted = step > idx
            const Icon = s.icon

            return (
              <div 
                key={idx} 
                className={`flex items-center space-x-4 p-3 rounded-xl transition-all duration-500 ${
                  isActive ? 'bg-white/10 border border-white/10' : 'opacity-50'
                } ${isCompleted ? 'opacity-100 text-emerald-400' : ''}`}
                style={{
                  display: step >= idx - 1 ? 'flex' : 'none'
                }}
              >
                <div className={`shrink-0 ${isCompleted ? 'text-emerald-400' : isActive ? 'text-fuchsia-400 animate-pulse' : 'text-zinc-500'}`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : isActive ? <Loader2 className="w-5 h-5 animate-spin" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-sm font-medium ${isCompleted ? 'text-zinc-200' : isActive ? 'text-white' : 'text-zinc-600'}`}>
                  {s.text}
                </span>
              </div>
            )
          })}
        </div>
        )}

      </div>
    </div>
  )
}
