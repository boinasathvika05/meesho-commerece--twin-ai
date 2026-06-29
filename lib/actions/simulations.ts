'use strict'
'use server'

import { createClient } from '@/lib/supabase/server'
import { callGemini, getMockGrowthSimulation } from '@/lib/ai/gemini'
import { prompts } from '@/lib/ai/prompts'
import { revalidatePath } from 'next/cache'
import { generateSnapshot } from './snapshot'

export async function getSimulations() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data, error } = await supabase.from('growth_simulations').select('*').order('created_at', { ascending: false })
  if (error) {
    console.error("DB Select Failed:", error.message);
    return [];
  }

  return data
}

interface RunSimulationInput {
  budget: number
  inventory: number
  currentMonthlyRevenue: number
  category: string
}

export async function runSimulation(input: RunSimulationInput) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { budget, inventory, currentMonthlyRevenue, category } = input

  // Fetch seller metrics
  const { getSellerMetrics } = await import('@/lib/actions/metrics')
  const sellerMetrics = await getSellerMetrics()

  // 1. Run AI Growth Simulation
  const promptText = prompts.growthSimulation(budget, inventory, currentMonthlyRevenue, category, sellerMetrics)
  const simulationResult = await callGemini(promptText, () =>
    getMockGrowthSimulation(budget, inventory, currentMonthlyRevenue, category)
  )

  // 2. Save simulation result
  const { data, error } = await supabase.from('growth_simulations').insert({
    user_id: user.id,
    budget,
    inventory,
    current_monthly_revenue: currentMonthlyRevenue,
    category,
    forecast_revenue: simulationResult.forecast_revenue,
    forecast_profit: simulationResult.forecast_profit,
    growth_potential: simulationResult.growth_potential,
    business_advice: simulationResult.business_advice
  }).select().single()

  if (error) {
    console.error("DB Insert Failed:", error.message);
    // Return mock data fallback
    const fallbackData = {
      id: Math.random().toString(),
      user_id: user.id,
      budget,
      inventory,
      current_monthly_revenue: currentMonthlyRevenue,
      category,
      forecast_revenue: simulationResult.forecast_revenue,
      forecast_profit: simulationResult.forecast_profit,
      growth_potential: simulationResult.growth_potential,
      business_advice: simulationResult.business_advice,
      created_at: new Date().toISOString()
    };
    
    // 3. Trigger new Business Snapshot calculation
    try {
      await generateSnapshot()
    } catch (snapErr) {
      console.error('Failed to regenerate business snapshot:', snapErr)
    }

    revalidatePath('/dashboard')
    revalidatePath('/growth-simulator')
    revalidatePath('/insights')

    return fallbackData;
  }

  // 3. Trigger new Business Snapshot calculation
  try {
    await generateSnapshot()
  } catch (snapErr) {
    console.error('Failed to regenerate business snapshot:', snapErr)
  }

  revalidatePath('/dashboard')
  revalidatePath('/growth-simulator')
  revalidatePath('/insights')

  return data
}
