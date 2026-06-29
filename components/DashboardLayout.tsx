import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import FloatingAdvisor from './FloatingAdvisor'
import { createClient } from '@/lib/supabase/server'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const supabase = await createClient()

  // Get user session
  const { data: { user } } = await supabase.auth.getUser()
  const userEmail = user?.email
  const userName = user?.user_metadata?.name || userEmail?.split('@')[0] || 'Seller Partner'

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      {/* Sidebar */}
      <Sidebar userEmail={userEmail} userName={userName} />

      {/* Main Content Area */}
      <div className="flex-1 pl-64 flex flex-col min-h-screen">
        {/* Navbar */}
        <Navbar />

        {/* Content Wrapper */}
        <main className="flex-1 pt-16 px-8 pb-12 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Floating AI Business Advisor Chat Orb */}
      <FloatingAdvisor />
    </div>
  )
}
