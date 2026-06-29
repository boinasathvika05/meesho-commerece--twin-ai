'use client'

import React, { useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CopyButtonProps {
  text: string
  className?: string
  label?: string
}

export default function CopyButton({ text, className = '', label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text:', err)
    }
  }

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center space-x-1.5 px-3 py-1.5 bg-white/5 hover:bg-fuchsia-500/10 border border-white/5 hover:border-fuchsia-500/30 text-[10px] font-semibold rounded-lg text-zinc-300 hover:text-white transition-all cursor-pointer ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-emerald-400 animate-scale" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label || 'Copy'}</span>
        </>
      )}
    </button>
  )
}
