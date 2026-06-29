'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  TrendingUp, 
  Sparkles, 
  FileText, 
  Lightbulb, 
  LogOut,
  User
} from 'lucide-react'
import { logout } from '@/lib/actions/auth'
import { useLanguage } from '@/components/LanguageProvider'

interface SidebarProps {
  userEmail?: string | null
  userName?: string | null
}

export default function Sidebar({ userEmail, userName }: SidebarProps) {
  const pathname = usePathname()
  const { t } = useLanguage()

  const menuItems = [
    { name: t('nav.dashboard'), path: '/dashboard', icon: LayoutDashboard },
    { name: t('nav.sharkTank'), path: '/shark-tank', icon: Sparkles },
    { name: 'Product Store', path: '/product-store', icon: LayoutDashboard }, // Added!
    { name: t('nav.socialCopy'), path: '/content-generator', icon: FileText },
    { name: t('nav.growthSimulator'), path: '/growth-simulator', icon: TrendingUp },
    { name: t('nav.insights'), path: '/insights', icon: Lightbulb },
  ]

  const handleLogout = async () => {
    try {
      await logout()
    } catch (err) {
      console.error('Logout error:', err)
    }
  }

  return (
    <aside className="w-64 bg-zinc-950/80 border-r border-white/10 h-screen flex flex-col justify-between fixed top-0 left-0 z-30 backdrop-blur-md">
      {/* Brand Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-md shadow-fuchsia-500/20">
            M
          </div>
          <div>
            <span className="font-bold text-sm text-white tracking-wide block">Meesho Twin</span>
            <span className="text-[10px] text-zinc-500 block -mt-0.5">AI Seller Co-Founder</span>
          </div>
        </Link>
      </div>

      {/* Menu Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5">
        {menuItems.map((item) => {
          const isActive = pathname === item.path
          const Icon = item.icon
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center space-x-3 px-3 rounded-xl font-medium transition-all duration-200 relative group py-2.5 text-sm ${
                isActive 
                  ? 'text-white' 
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 to-purple-500/5 border-l-2 border-fuchsia-500 rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={`w-4 h-4 z-10 transition-colors ${isActive ? 'text-fuchsia-500' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
              <span className="z-10">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* User Footer Profile */}
      <div className="p-4 border-t border-white/5 bg-black/20 space-y-3">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 border border-white/5">
            <User className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-zinc-200 truncate">{userName || 'Seller Partner'}</p>
            <p className="text-[10px] text-zinc-500 truncate">{userEmail || 'seller@meesho.com'}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-fuchsia-500 bg-white/5 hover:bg-fuchsia-500/10 border border-white/5 rounded-xl transition-all duration-200 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
