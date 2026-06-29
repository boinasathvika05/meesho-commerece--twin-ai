'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Lock, User, AlertCircle, RefreshCw } from 'lucide-react'
import { signup } from '@/lib/actions/auth'

export default function SignupPage() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    try {
      await signup(formData)
    } catch (err) {
      if (err instanceof Error && err.message === 'NEXT_REDIRECT') throw err
      const errorMsg = err instanceof Error ? err.message : 'Failed to create account. Please try again.'
      setError(errorMsg)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-fuchsia-600/10 glow-orb" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-500/10 glow-orb" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md p-8 glass-card rounded-2xl shadow-2xl relative z-10"
      >
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 justify-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-md">
              M
            </div>
            <span className="font-bold text-sm text-white tracking-wide">Meesho Twin</span>
          </Link>
          <h2 className="text-xl font-bold text-white">Create your account</h2>
          <p className="text-xs text-zinc-400">Launch your AI Co-Founder today</p>
        </div>

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl text-fuchsia-400 text-xs flex items-center space-x-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-400 uppercase font-semibold pl-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              <input
                name="name"
                type="text"
                required
                placeholder="Pooja Sharma"
                className="w-full glass-input pl-10 pr-4 py-2.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-zinc-400 uppercase font-semibold pl-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full glass-input pl-10 pr-4 py-2.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-zinc-400 uppercase font-semibold pl-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
              <input
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="w-full glass-input pl-10 pr-4 py-2.5 text-xs text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold text-xs py-3 rounded-xl transition-all duration-200 shadow-lg shadow-fuchsia-600/10 flex items-center justify-center space-x-2 cursor-pointer mt-2"
          >
            {loading ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <>
                <span>Generate AI Co-Founder Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-zinc-500">
            Already have an account?{' '}
            <Link href="/login" className="text-fuchsia-400 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
