'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Sparkles, Trash2, RefreshCw } from 'lucide-react'
import { sendMessageToAdvisor, getConversations, clearConversationHistory } from '@/lib/actions/advisor'
import { AIConversation } from '@/types'

export default function FloatingAdvisor() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<AIConversation[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(true)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen) {
      loadHistory()
    }
  }, [isOpen])

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const loadHistory = async () => {
    try {
      setInitializing(true)
      const data = await getConversations()
      setMessages(data)
    } catch (err) {
      console.error('Failed to load advisor conversations:', err)
    } finally {
      setInitializing(false)
    }
  }

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSend = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg = text.trim()
    setInput('')
    setLoading(true)

    // Append user message optimistically (temp ID)
    const tempUserMsg: AIConversation = {
      id: 'temp-user-' + Date.now(),
      user_id: '',
      message: userMsg,
      response: '',
      created_at: new Date().toISOString()
    }
    setMessages(prev => [...prev, tempUserMsg])

    try {
      const data = await sendMessageToAdvisor(userMsg)
      // Replace last item or append the returned DB message
      setMessages(prev => prev.filter(m => m.id !== tempUserMsg.id).concat(data))
    } catch (err) {
      console.error('Failed to send message:', err)
      // Update the optimistic message with error info
      setMessages(prev => prev.map(m => m.id === tempUserMsg.id ? {
        ...m,
        response: 'Sorry, I encountered an error. Please check your network or try again later.'
      } : m))
    } finally {
      setLoading(false)
    }
  }

  const handleClear = async () => {
    if (window.confirm('Clear your conversation history?')) {
      try {
        await clearConversationHistory()
        setMessages([])
      } catch (err) {
        console.error('Failed to clear conversations:', err)
      }
    }
  }

  const suggestions = [
    'What should I sell?',
    'Why are my sales dropping?',
    'Suggest products for Hyderabad.'
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-80 md:w-96 h-[500px] glass-card rounded-2xl shadow-2xl flex flex-col mb-4 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-neutral-900 to-neutral-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full absolute top-0 left-0 animate-ping opacity-75" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-fuchsia-500 animate-pulse" />
                    AI Product Advisor
                  </h3>
                  <p className="text-[10px] text-zinc-400">Your Co-Founder Twin is active</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {messages.length > 0 && (
                  <button
                    onClick={handleClear}
                    title="Clear history"
                    className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-fuchsia-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {initializing ? (
                <div className="h-full flex items-center justify-center flex-col space-y-2 text-zinc-500">
                  <RefreshCw className="w-5 h-5 animate-spin text-fuchsia-500" />
                  <p className="text-xs">Synchronizing history...</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="h-full flex flex-col justify-between py-2">
                  <div className="text-center py-6 space-y-2">
                    <div className="w-12 h-12 bg-fuchsia-500/10 rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="w-6 h-6 text-fuchsia-500" />
                    </div>
                    <h4 className="text-sm font-semibold text-zinc-200">Hello, I am your Twin</h4>
                    <p className="text-xs text-zinc-400 max-w-[240px] mx-auto">
                      Ask me about product selection, regional demands, or profit boosting strategies.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider pl-1">Suggested Questions</p>
                    {suggestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(q)}
                        className="w-full text-left p-2.5 text-xs bg-white/5 hover:bg-fuchsia-500/10 hover:border-fuchsia-500/30 border border-white/5 rounded-xl text-zinc-300 hover:text-white transition-all duration-200"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((m) => (
                    <div key={m.id} className="space-y-2.5">
                      {/* User Query */}
                      {m.message && (
                        <div className="flex justify-end">
                          <div className="bg-fuchsia-600 text-white rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs max-w-[85%] shadow-md">
                            {m.message}
                          </div>
                        </div>
                      )}
                      {/* AI Response */}
                      {m.response ? (
                        <div className="flex justify-start">
                          <div className="bg-white/5 border border-white/10 text-zinc-200 rounded-2xl rounded-tl-sm px-3.5 py-2 text-xs max-w-[85%] whitespace-pre-wrap leading-relaxed shadow-sm">
                            {m.response}
                          </div>
                        </div>
                      ) : (
                        // Loader if response is pending
                        <div className="flex justify-start">
                          <div className="bg-white/5 border border-white/10 text-zinc-400 rounded-2xl rounded-tl-sm px-3.5 py-3 text-xs w-[85%] flex items-center space-x-2">
                            <span className="flex space-x-1">
                              <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                              <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                              <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                            </span>
                            <span className="italic pl-1">Analyzing your business...</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
              )}

              {/* Loader while waiting for response */}
              {loading && !messages[messages.length - 1]?.message && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 text-zinc-400 rounded-2xl rounded-tl-sm px-3.5 py-3 text-xs w-[85%] flex items-center space-x-2">
                    <span className="flex space-x-1">
                      <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </span>
                    <span className="italic pl-1">Analyzing your business...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend(input)
              }}
              className="p-3 border-t border-white/10 bg-black/40 flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask your AI Co-Founder..."
                disabled={loading}
                className="flex-1 bg-white/5 border border-white/10 focus:border-fuchsia-500/50 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:ring-1 focus:ring-fuchsia-500/50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2 bg-fuchsia-600 hover:bg-fuchsia-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-white rounded-xl transition-all duration-200"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Orb Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-tr from-fuchsia-600 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-fuchsia-500/30 text-white focus:outline-none pulse-advisor relative overflow-hidden"
      >
        {/* Glow inner layer */}
        <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="msg"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              <Sparkles className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
