'use strict'
'use server'

import { createClient } from '@/lib/supabase/server'
import { callGemini } from '@/lib/ai/gemini'


export interface InsightsResult {
  top_opportunity: string
  potential_risks: string
  suggested_next_product: string
  growth_recommendation: string
}

export async function getInsights(): Promise<InsightsResult> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  // Fetch products
  const { data: products } = await supabase
    .from('products')
    .select('name, category, success_probability, recommendation, cost_price, selling_price')
    .order('created_at', { ascending: false })
    .limit(10)

  // Fetch simulations
  const { data: simulations } = await supabase
    .from('growth_simulations')
    .select('category, budget, forecast_profit, growth_potential')
    .order('created_at', { ascending: false })
    .limit(5)

  const hasData = (products && products.length > 0) || (simulations && simulations.length > 0)

  const fallback = () => ({
    top_opportunity: 'Traditional Festive Jewellery (Kundan Sets & Pearls)',
    potential_risks: 'Inventory lockup due to over-purchasing slow-moving items in off-season. Competitors underpricing standard listings.',
    suggested_next_product: 'Handmade Beaded Pearl Choker (Estimated Cost: ₹75, Selling Price: ₹299 on Meesho)',
    growth_recommendation: 'Allocate 60% of your simulation capital to high-margin jewellery items. Create a 3-day WhatsApp campaign for early bird festive pre-orders.'
  })

  if (!hasData) {
    return fallback()
  }

  // Compile prompt context
  const productsStr = products?.map(p => `${p.name} (${p.category}): success=${p.success_probability}%, rec=${p.recommendation}, price=₹${p.selling_price}`).join('; ') || 'None'
  const simulationsStr = simulations?.map(s => `Category ${s.category} budget ₹${s.budget} forecast profit ₹${s.forecast_profit}`).join('; ') || 'None'

  const promptText = `You are the Meesho AI Commerce Twin Insights generator. Analyze the seller's catalog and forecasting history to generate growth diagnostics:
- Catalog History: ${productsStr}
- Simulations Run: ${simulationsStr}

Provide clear, actionable analysis.
You MUST respond with a RAW JSON object and nothing else. Do NOT wrap in markdown code blocks.
The JSON object must have exactly these keys:
{
  "top_opportunity": string, // Bullet point summary of highest opportunity path
  "potential_risks": string, // Diagnostic check of risks matching margins or stockouts
  "suggested_next_product": string, // Exact product suggestions with sourcing targets
  "growth_recommendation": string // Clear co-founder operational scaling recommendation
}`

  try {
    const data = await callGemini<InsightsResult>(promptText, fallback)
    return data
  } catch (err) {
    console.error('Failed to generate insights, using fallback:', err)
    return fallback()
  }
}
