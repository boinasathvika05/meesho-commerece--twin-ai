'use strict'
'use server'

import { createClient } from '@/lib/supabase/server'
import { callGemini, getMockBusinessSnapshot } from '@/lib/ai/gemini'
import { prompts } from '@/lib/ai/prompts'
import { revalidatePath } from 'next/cache'

export async function getLatestSnapshot() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('business_snapshots')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)

  if (error) {
    console.error('Failed to get snapshot:', error.message)
    return null
  }

  if (!data || data.length === 0) {
    // Generate a real snapshot dynamically instead of returning a demo
    return await generateSnapshot()
  }

  return data[0]
}

export async function generateSnapshot() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  // Fetch all user products
  const { data: products } = await supabase
    .from('products')
    .select('name, category, cost_price, selling_price, success_probability, recommendation')

  // Fetch all user growth simulations
  const { data: simulations } = await supabase
    .from('growth_simulations')
    .select('budget, inventory, forecast_revenue, forecast_profit, growth_potential')

  // Get Seller Metrics
  const { getSellerMetrics } = await import('@/lib/actions/metrics')
  const sellerMetrics = await getSellerMetrics()

  // Format data for prompt
  const productsList = (products || []).map(p => `${p.name} (${p.category}) - ${p.recommendation}`).join('\n') || 'No products yet'
  const simulationsList = (simulations || []).map(s => `Budget ₹${s.budget} -> Forecast ₹${s.forecast_revenue}`).join('\n') || 'No simulations yet'

  const snapshotPrompt = prompts.businessSnapshot(productsList, simulationsList, sellerMetrics)

  // Calculate parameters for fallback
  const productsCount = products ? products.length : 0
  const avgDemand = productsCount > 0
    ? Math.round((products || []).reduce((acc, curr) => acc + (curr.success_probability || 0), 0) / productsCount)
    : 0
  const latestSimProfit = simulations && simulations.length > 0
    ? Number(simulations[0].forecast_profit || 0)
    : 0

  const snapshotData = await callGemini(snapshotPrompt, () =>
    getMockBusinessSnapshot(productsCount, avgDemand, latestSimProfit)
  )

  // Insert into DB
  const { data, error } = await supabase.from('business_snapshots').insert({
    user_id: user.id,
    business_health: snapshotData.business_health,
    growth_score: snapshotData.growth_score,
    risk_score: snapshotData.risk_score,
    top_opportunity: snapshotData.top_opportunity,
    recommended_action: snapshotData.recommended_action,
    summary: snapshotData.summary
  }).select().single()

  if (error) {
    // Silently fall back to in-memory rendering if DB schema is incomplete
    // Return the generated data anyway so the UI can render
    return {
      id: 'temp-' + Date.now(),
      user_id: user.id,
      business_health: snapshotData.business_health,
      growth_score: snapshotData.growth_score,
      risk_score: snapshotData.risk_score,
      top_opportunity: snapshotData.top_opportunity,
      recommended_action: snapshotData.recommended_action,
      summary: snapshotData.summary,
      created_at: new Date().toISOString()
    }
  }

  revalidatePath('/dashboard')
  return data
}
