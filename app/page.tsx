'use client'

import React, { useState } from 'react'

import Link from 'next/link'

import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  TrendingUp, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight,
  TrendingDown
} from 'lucide-react'

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<'validation' | 'copy' | 'growth'>('validation')

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 overflow-x-hidden relative">
      {/* Background Glow Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-fuchsia-600/10 glow-orb" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 glow-orb" />
      <div className="absolute bottom-20 left-1/3 w-96 h-96 rounded-full bg-purple-600/10 glow-orb" />

      {/* Top Header */}
      <header className="border-b border-white/5 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-md shadow-fuchsia-500/20">
              M
            </div>
            <div>
              <span className="font-bold text-sm text-white tracking-wide block">Meesho Twin</span>
              <span className="text-[10px] text-zinc-500 block -mt-0.5">AI Seller Co-Founder</span>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <Link 
              href="/login" 
              className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/signup" 
              className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg shadow-fuchsia-600/20 transition-all duration-200"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto text-center z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="space-y-6 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-full px-3.5 py-1.5 text-xs text-fuchsia-400 font-medium">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Introducing Your AI Co-Founder for Selling Online</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Grow Your Online Business with <span className="text-gradient-meesho">AI</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Predict demand, validate products, generate marketing content, and scale smarter. Meesho AI Twin removes the guesswork from selling.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              href="/signup" 
              className="w-full sm:w-auto bg-gradient-to-r from-fuchsia-600 to-purple-500 hover:opacity-95 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-fuchsia-500/10 flex items-center justify-center space-x-2 transition-all duration-200"
            >
              <span>Launch Your Twin</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="/login" 
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 font-semibold px-6 py-3 rounded-xl transition-all duration-200 flex items-center justify-center"
            >
              Sign In Instead
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Interactive AI Dashboard Preview */}
      <section className="py-12 px-6 max-w-6xl mx-auto z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-2xl p-6 md:p-8 shadow-2xl border-white/10 relative overflow-hidden"
        >
          {/* Header of preview */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 mb-8 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-500 border border-fuchsia-500/20">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Dashboard Preview</h3>
                <p className="text-xs text-zinc-500">Live AI Analytics Simulator</p>
              </div>
            </div>
            {/* Control Tabs */}
            <div className="flex space-x-1 bg-white/5 border border-white/5 p-1 rounded-xl">
              {(['validation', 'copy', 'growth'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg capitalize transition-all cursor-pointer ${
                    activeTab === tab 
                      ? 'bg-fuchsia-600 text-white shadow-md' 
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-[10px] text-zinc-500 uppercase font-semibold">Total Products</span>
              <p className="text-xl font-bold text-white mt-1">12</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-[10px] text-zinc-500 uppercase font-semibold">Growth Forecast</span>
              <p className="text-xl font-bold text-emerald-400 mt-1">+48.2%</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-[10px] text-zinc-500 uppercase font-semibold">Avg Demand Rating</span>
              <p className="text-xl font-bold text-fuchsia-400 mt-1">84%</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <span className="text-[10px] text-zinc-500 uppercase font-semibold">Business Health</span>
              <p className="text-xl font-bold text-white mt-1">Excellent</p>
            </div>
          </div>

          {/* Dynamic Tab Content with Framer Motion */}
          <div className="bg-black/30 border border-white/5 rounded-xl p-6 min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {activeTab === 'validation' && (
                <motion.div
                  key="validation"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full grid md:grid-cols-3 gap-6"
                >
                  <div className="col-span-2 space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs text-fuchsia-400 font-semibold">AI Shark Tank Audit</span>
                      <h4 className="text-lg font-bold text-white">Handcrafted Kundan Choker Set</h4>
                    </div>
                    <p className="text-xs text-zinc-400">
                      High-end festive jewelry item. Source Cost: ₹180. Expected Meesho listing: ₹550.
                    </p>
                    <div className="flex gap-2">
                      <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-semibold px-2.5 py-1 rounded-lg">
                        Launch Recommended
                      </span>
                      <span className="bg-white/5 border border-white/10 text-zinc-300 text-[10px] font-semibold px-2.5 py-1 rounded-lg">
                        Festive Surge Match
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 bg-white/5 border border-white/5 p-4 rounded-xl flex flex-col justify-center">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400">Demand Score</span>
                      <span className="font-bold text-emerald-400">92/100</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full w-[92%]" />
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-400">Competition Score</span>
                      <span className="font-bold text-purple-400">45/100</span>
                    </div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-purple-400 h-full w-[45%]" />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'copy' && (
                <motion.div
                  key="copy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-fuchsia-400 font-semibold">Generated Copy - WhatsApp Campaign</span>
                    <button className="text-[10px] text-zinc-400 hover:text-white border border-white/10 rounded px-2 py-0.5">Copy</button>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/15 rounded-lg font-mono text-[11px] leading-relaxed text-zinc-300 whitespace-pre-line">
                    {`*Exclusive Festive Alert!* 🌟\nGet the gorgeous *Handcrafted Kundan Choker Set* at a wholesale price!\n\n✨ Premium royal finish\n✨ Perfect match for sarees & lehengas\n✨ Free Delivery & COD available\n\nOrder directly by replying to this message! 🛍️👇`}
                  </div>
                </motion.div>
              )}

              {activeTab === 'growth' && (
                <motion.div
                  key="growth"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full grid md:grid-cols-2 gap-6"
                >
                  <div className="space-y-3">
                    <span className="text-xs text-fuchsia-400 font-semibold">Growth Simulation Output</span>
                    <h4 className="text-base font-bold text-white">Target Investment: ₹15,000</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Sourcing an extra 80 units of high-demand Kundan Jewelry will unlock significant scaling advantages.
                    </p>
                    <div className="p-3 bg-fuchsia-500/5 border border-fuchsia-500/10 rounded-lg text-zinc-300 text-xs italic">
                      &quot;Leverage early October traffic. Set up listing bundle deals to clear 90% of stock in 12 days.&quot;
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg flex flex-col justify-center">
                      <span className="text-[9px] text-zinc-500 uppercase font-semibold">Forecast Revenue</span>
                      <span className="text-base font-bold text-white mt-0.5">₹44,000</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-3 rounded-lg flex flex-col justify-center">
                      <span className="text-[9px] text-zinc-500 uppercase font-semibold">Forecast Profit</span>
                      <span className="text-base font-bold text-emerald-400 mt-0.5">₹29,600</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* Before vs After AI Comparison Slider */}
      <section className="py-20 px-6 max-w-7xl mx-auto z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">The AI Twin Transformation</h2>
          <p className="text-sm text-zinc-400">
            Compare how sellers operate before integrating Meesho AI Twin versus the optimized growth model.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Before */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-6 bg-zinc-900/40 border border-white/5 rounded-2xl space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-600/5 rounded-full blur-xl" />
            <div className="flex items-center space-x-3 text-fuchsia-500 font-bold text-sm">
              <TrendingDown className="w-5 h-5" />
              <span>Before AI Commerce Twin</span>
            </div>
            <ul className="space-y-3.5 text-xs text-zinc-400">
              <li className="flex items-start gap-2.5">
                <span className="text-fuchsia-500 font-bold">✕</span>
                <span>Product sourcing is based on guesswork, resulting in dead stock.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-fuchsia-500 font-bold">✕</span>
                <span>Struggling to write product listings and social media ads.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-fuchsia-500 font-bold">✕</span>
                <span>Revenue forecasting is non-existent; capital is constantly locked up.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-fuchsia-500 font-bold">✕</span>
                <span>No strategic insights on regional demand spikes (e.g. Hyderabad, Kerala).</span>
              </li>
            </ul>
          </motion.div>

          {/* After */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-6 bg-gradient-to-b from-rose-950/20 to-zinc-900 border border-fuchsia-500/20 rounded-2xl space-y-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />
            <div className="flex items-center space-x-3 text-emerald-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <span>With AI Commerce Twin</span>
            </div>
            <ul className="space-y-3.5 text-xs text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Pre-validate items with 90%+ accuracy before purchasing stock.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>1-Click generate captions, hashtags, and WhatsApp messages.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Simulate budget investments and predict profit margins instantly.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Receive targeted regional recommendations to maximize seasonal trends.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5 z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Powerful Growth Core</h2>
          <p className="text-sm text-zinc-400">Everything you need to launch, scale, and manage your online business.</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* Card 1 */}
          <motion.div 
            variants={fadeIn}
            whileHover={{ y: -4 }}
            className="p-6 bg-zinc-900/40 border border-white/5 hover:border-fuchsia-500/30 rounded-2xl space-y-4 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-500 border border-fuchsia-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">AI Shark Tank</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Upload product detail and description. The AI rates demand, competition, and profitability with a simple recommendation: Launch, Avoid, or Moderate Risk.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={fadeIn}
            whileHover={{ y: -4 }}
            className="p-6 bg-zinc-900/40 border border-white/5 hover:border-fuchsia-500/30 rounded-2xl space-y-4 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 border border-purple-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Social Commerce Copy</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Auto-generate optimized captions for Instagram, Facebook, and WhatsApp campaigns. Copy hashtags and ad copy directly to your clipboard in one tap.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={fadeIn}
            whileHover={{ y: -4 }}
            className="p-6 bg-zinc-900/40 border border-white/5 hover:border-fuchsia-500/30 rounded-2xl space-y-4 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 border border-purple-500/20">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base">Growth Simulator</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Simulate investment scenarios. Input your budget and stock targets to receive revenue and net profit predictions alongside custom business growth plans.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5 z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
          <p className="text-sm text-zinc-400">Launch your business in three simple steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
          <div className="space-y-4 relative">
            <div className="w-10 h-10 rounded-full bg-fuchsia-600 text-white flex items-center justify-center font-bold text-sm shadow-md">1</div>
            <h3 className="font-bold text-white text-base">Register Your Shop</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Create your account in seconds. Access your protected Growth Dashboard.
            </p>
          </div>
          <div className="space-y-4 relative">
            <div className="w-10 h-10 rounded-full bg-fuchsia-600 text-white flex items-center justify-center font-bold text-sm shadow-md">2</div>
            <h3 className="font-bold text-white text-base">Validate & Audit</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Run potential products through the Shark Tank AI validator. Secure high-scoring inventory.
            </p>
          </div>
          <div className="space-y-4 relative">
            <div className="w-10 h-10 rounded-full bg-fuchsia-600 text-white flex items-center justify-center font-bold text-sm shadow-md">3</div>
            <h3 className="font-bold text-white text-base">Scale with Co-Founder</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Generate ad copies, forecast profits, and consult your floating AI Twin Business Advisor anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5 z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">Seller Success Stories</h2>
          <p className="text-sm text-zinc-400">Read how sellers scaled using Meesho AI Twin.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="p-6 bg-zinc-900/30 border border-white/5 rounded-2xl space-y-4">
            <p className="text-xs text-zinc-300 italic">
              &quot;The Shark Tank audit saved me over ₹40,000. I was about to buy a large consignment of bags, but the AI flagged high competition. I shifted to artificial jewellery and sold out in a week!&quot;
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-fuchsia-500/20 flex items-center justify-center text-xs font-bold text-fuchsia-400">PK</div>
              <div>
                <h4 className="text-xs font-bold text-white">Pooja K.</h4>
                <p className="text-[10px] text-zinc-500">Jewellery Seller, Hyderabad</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-zinc-900/30 border border-white/5 rounded-2xl space-y-4">
            <p className="text-xs text-zinc-300 italic">
              &quot;I used to spend hours struggling to write descriptions and captions. The content generator creates WhatsApp messages that look highly professional, leading to a 3x boost in customer conversions.&quot;
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-400">AM</div>
              <div>
                <h4 className="text-xs font-bold text-white">Anil M.</h4>
                <p className="text-[10px] text-zinc-500">Clothing Supplier, Surat</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-zinc-900/30 border border-white/5 rounded-2xl space-y-4 md:col-span-2 lg:col-span-1">
            <p className="text-xs text-zinc-300 italic">
              &quot;Running simulations helps me map out my monthly budget. The AI recommendations on keeping inventory above threshold levels completely resolved our previous stocking issues.&quot;
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-400">RS</div>
              <div>
                <h4 className="text-xs font-bold text-white">Rahul S.</h4>
                <p className="text-[10px] text-zinc-500">Home Decor Seller, Delhi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="bg-gradient-to-r from-rose-950/30 to-amber-950/20 border border-white/10 rounded-3xl p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Ready to Scale Your E-commerce Shop?</h2>
          <p className="text-xs md:text-sm text-zinc-300 max-w-xl mx-auto">
            Stop guessing. Harness the power of generative AI and predictive modeling to make decisions that actually increase your net profit margins.
          </p>
          <div className="pt-2">
            <Link 
              href="/signup" 
              className="inline-flex items-center space-x-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-fuchsia-600/20 transition-all duration-200"
            >
              <span>Get Started for Free</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 bg-zinc-950 text-zinc-500 text-center">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="text-xs">© 2026 Meesho AI Commerce Twin. All rights reserved.</p>
          <p className="text-[10px] text-zinc-600">Built for modern digital commerce. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  )
}
