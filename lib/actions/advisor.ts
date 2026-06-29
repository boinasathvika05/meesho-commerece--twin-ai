'use server'

import { createClient } from '@/lib/supabase/server'
import { getMockBusinessAdvisor } from '@/lib/ai/gemini'
import { prompts } from '@/lib/ai/prompts'
import { revalidatePath } from 'next/cache'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function getConversations() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data, error } = await supabase
    .from('ai_conversations')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) {
    console.error("DB Select Failed:", error.message);
    return [];
  }
  return data
}

export async function sendMessageToAdvisor(message: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  // 1. Fetch user products (Using our cached fallback function!)
  const { getProducts } = await import('@/lib/actions/products')
  const products = await getProducts()

  // 2. Fetch user simulations
  const { data: simulations } = await supabase
    .from('growth_simulations')
    .select('category, budget, forecast_profit, growth_potential')
    .limit(5)

  // 3. Fetch user snapshots
  const { data: snapshots } = await supabase.from('business_snapshots').select('summary').eq('user_id', user.id).order('created_at', { ascending: false }).limit(2)

  // 3. Get Seller Metrics
  const { getSellerMetrics } = await import('@/lib/actions/metrics')
  const sellerMetrics = await getSellerMetrics()

  // 4. Format history
  const history = {
    products: products && products.length > 0 
      ? products.map(p => `${p.name} (${p.category}): success_probability=${p.success_probability}%, stock_left=${p.stock_left}, booked count (units_sold)=${p.units_sold}, quality (rating)=${p.rating}, reviews=${p.reviews}`).join('; ')
      : 'No products registered yet.',
    simulations: simulations && simulations.length > 0
      ? simulations.map(s => `${s.category} simulation with budget ₹${s.budget}: forecasted profit ₹${s.forecast_profit}, growth potential ${s.growth_potential}%`).join('; ')
      : 'No simulations run yet.',
    snapshots: snapshots && snapshots.length > 0
      ? snapshots.map(sn => sn.summary).join(' | ')
      : 'No snapshot score history.'
  }

  // 4. Run AI generation
  const promptText = prompts.productAdvisor(message, history, sellerMetrics)

  let responseText = ''
  try {
    const aiKey = process.env.GEMINI_API_KEY
    if (aiKey) {
      const client = new GoogleGenerativeAI(aiKey)
      const model = client.getGenerativeModel({ model: 'gemini-1.5-pro' })
      const response = await model.generateContent(promptText)
      responseText = response.response.text() || ''
    } else {
      throw new Error('GEMINI_API_KEY is not configured.')
    }
  } catch (error) {
    console.error('Advisor AI generation failed:', error)
    // Fallback to mock if API key is invalid or missing
    responseText = getMockBusinessAdvisor(message)
  }

  if (!responseText) {
    responseText = "I'm sorry, I couldn't process your request right now. Please try again."
  }

  // 5. Store conversation
  const { data, error } = await supabase.from('ai_conversations').insert({
    user_id: user.id,
    message,
    response: responseText
  }).select().single()

  if (error) {
    console.error('Failed to save conversation to DB:', error.message)
    return {
      id: 'temp-' + Date.now(),
      user_id: user.id,
      message,
      response: responseText,
      created_at: new Date().toISOString()
    }
  }

  revalidatePath('/dashboard')
  return data
}

export async function clearConversationHistory() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { error } = await supabase
    .from('ai_conversations')
    .delete()
    .eq('user_id', user.id)

  if (error) {
    console.error("DB Delete Failed:", error.message);
    return { success: true };
  }

  revalidatePath('/dashboard')
  return { success: true }
}
