'use strict'
'use server'

import { createClient } from '@/lib/supabase/server'
import { callGemini, getMockValidation, getMockMarketingContent } from '@/lib/ai/gemini'
import { prompts } from '@/lib/ai/prompts'
import { revalidatePath } from 'next/cache'
import { generateSnapshot } from './snapshot'
import { Product } from '@/types'

// Global cache for fallback when Supabase lacks columns
// This ensures products persist across the session.
const globalAny = global as typeof globalThis & { mockProductsCache: Product[] };
if (!globalAny.mockProductsCache) {
  globalAny.mockProductsCache = [];
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
  if (error || !data || data.length === 0) {
    if (error) console.error("DB Select Failed:", error.message);
    // Return mock cache if DB fails or is empty
    return globalAny.mockProductsCache.filter((p: Product) => p.user_id === user.id);
  }

  return data as Product[]
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { data, error } = await supabase.from('products').select('*').eq('id', id).single()
  if (error || !data) {
    if (error) console.error("DB Select Failed:", error.message);
    const mockMatch = globalAny.mockProductsCache.find((p: Product) => p.id === id && p.user_id === user.id)
    return mockMatch || null;
  }

  return data as Product
}

interface CreateProductInput {
  name: string
  category: string
  costPrice: number
  sellingPrice: number
  description: string
  imageUrl?: string
}

export async function analyzeProduct(input: CreateProductInput): Promise<Product> {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  const { name, category, costPrice, sellingPrice, description, imageUrl } = input

  // Fetch seller metrics
  const { getSellerMetrics } = await import('@/lib/actions/metrics')
  const sellerMetrics = await getSellerMetrics()

  // 1. Run Shark Tank AI Product Validation
  const validationPrompt = prompts.productValidation(name, category, costPrice, sellingPrice, description, sellerMetrics)
  const validationResult = await callGemini(validationPrompt, () => 
    getMockValidation(name, category, costPrice, sellingPrice)
  )

  // 2. Run Social Commerce Content Generation
  const marketingPrompt = prompts.marketingContent(name, category, description)
  const marketingResult = await callGemini(marketingPrompt, () => 
    getMockMarketingContent(name, category)
  )

  // 3. Generate realistic seller metrics for the Product Store
  const rating = Number((Math.random() * (5.0 - 4.0) + 4.0).toFixed(1))
  const reviews = Math.floor(Math.random() * 500) + 20
  const stock_left = Math.floor(Math.random() * 150) + 5
  const units_sold = Math.floor(Math.random() * 2000) + 100
  const revenue = units_sold * sellingPrice
  const views = units_sold * (Math.floor(Math.random() * 10) + 5)
  const wishlist = Math.floor(views * 0.15)

  const productData: Product = {
    id: crypto.randomUUID(),
    user_id: user.id,
    name,
    category,
    cost_price: costPrice,
    selling_price: sellingPrice,
    description,
    image_url: imageUrl || null,
    keywords: null,
    // Validation
    demand_score: validationResult.demand_score,
    competition_score: validationResult.competition_score,
    profit_score: validationResult.profit_score,
    success_probability: validationResult.success_probability,
    recommendation: validationResult.recommendation,
    seasonal_trend: validationResult.seasonal_trend || 'Year-round',
    target_audience_fit: validationResult.target_audience_fit || 'Broad Audience',
    best_selling_regions: validationResult.best_selling_regions || 'All India',
    seasonal_opportunities: validationResult.seasonal_opportunities || 'Festive Season',
    festival_recommendations: validationResult.festival_recommendations || 'Diwali, Eid',
    risk_analysis: validationResult.risk_analysis || 'Moderate competition risk',
    growth_potential: validationResult.growth_potential || 'High',
    suggested_marketing_strategy: validationResult.suggested_marketing_strategy || 'Instagram & Influencer Marketing',
    expected_monthly_revenue: validationResult.expected_monthly_revenue || '₹50,000 - ₹1,00,000',
    expected_conversion_rate: validationResult.expected_conversion_rate || '3.5%',
    // Metrics
    rating,
    reviews,
    initial_stock: stock_left,
    stock_left,
    units_sold,
    revenue,
    views,
    wishlist,
    // Badges & Status
    status: 'active',
    is_trending: (validationResult.demand_score || 0) > 75,
    is_best_seller: units_sold > 500,
    is_low_stock: stock_left < 20,
    is_growing: (validationResult.success_probability || 0) > 70,
    // Marketing Content
    instagram_caption: marketingResult.instagram_caption,
    facebook_post: marketingResult.facebook_post,
    whatsapp_message: marketingResult.whatsapp_message,
    hashtags: marketingResult.hashtags,
    short_ad_copy: marketingResult.short_ad_copy,
    optimized_description: marketingResult.optimized_description,
    call_to_action: marketingResult.call_to_action,
    created_at: new Date().toISOString()
  }

  // DO NOT insert yet, return for preview
  return productData
}

export async function storeProduct(productData: Product) {
  const supabase = await createClient()

  // 4. Try Insert into DB
  const { data, error } = await supabase.from('products').insert(productData).select().single()

  if (error) {
    console.error("DB Insert Failed, saving to memory fallback:", error.message);
    globalAny.mockProductsCache = [productData, ...globalAny.mockProductsCache]
  }

  // 5. Trigger new Business Snapshot calculation
  try {
    await generateSnapshot()
  } catch (snapErr) {
    console.error('Failed to regenerate business snapshot:', snapErr)
  }

  revalidatePath('/dashboard')
  revalidatePath('/shark-tank')
  revalidatePath('/product-store')
  revalidatePath('/content-generator')
  revalidatePath('/insights')

  return error ? productData : data
}

export async function regenerateMarketingContent(productId: string) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Unauthorized')

  // Fetch product
  const product = await getProductById(productId)
  if (!product) throw new Error('Product not found')

  // Regenerate marketing copy
  const marketingPrompt = prompts.marketingContent(product.name, product.category, product.description || '')
  const marketingResult = await callGemini(marketingPrompt, () => 
    getMockMarketingContent(product.name, product.category)
  )

  const updates = {
    instagram_caption: marketingResult.instagram_caption,
    facebook_post: marketingResult.facebook_post,
    whatsapp_message: marketingResult.whatsapp_message,
    hashtags: marketingResult.hashtags,
    short_ad_copy: marketingResult.short_ad_copy,
    optimized_description: marketingResult.optimized_description,
    call_to_action: marketingResult.call_to_action
  }

  // Update product record in DB
  const { data, error } = await supabase.from('products').update(updates).eq('id', productId).select().single()

  if (error) {
    console.error("DB Update Failed:", error.message);
    // Update global cache fallback
    globalAny.mockProductsCache = globalAny.mockProductsCache.map((p: Product) => {
      if (p.id === productId) {
        return { ...p, ...updates }
      }
      return p
    })
  }

  revalidatePath('/dashboard')
  revalidatePath('/product-store')
  revalidatePath('/content-generator')

  return error ? { ...product, ...updates } : data
}
