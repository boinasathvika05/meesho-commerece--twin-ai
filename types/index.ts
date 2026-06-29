export interface Profile {
  id: string
  email: string
  name: string | null
  language: string
  bharat_mode: boolean
  is_demo_active: boolean
  business_category: string | null
  experience_level: string | null
  seller_connected: boolean
  created_at: string
}

export interface SellerMetrics {
  id: string
  user_id: string
  total_products: number
  total_orders: number
  total_revenue: number
  total_returns: number
  average_rating: number
  created_at: string
}

export interface Product {
  id: string
  user_id: string
  name: string
  category: string
  cost_price: number
  selling_price: number
  description: string | null
  image_url: string | null
  keywords: string | null
  // Shark Tank Analysis
  demand_score: number | null
  competition_score: number | null
  profit_score: number | null
  success_probability: number | null
  recommendation: string | null
  seasonal_trend: string | null
  target_audience_fit: string | null
  best_selling_regions: string | null
  seasonal_opportunities: string | null
  festival_recommendations: string | null
  risk_analysis: string | null
  growth_potential: string | null
  suggested_marketing_strategy: string | null
  expected_monthly_revenue: string | null
  expected_conversion_rate: string | null
  // Product Store Performance Metrics
  rating: number
  reviews: number
  initial_stock: number
  stock_left: number
  units_sold: number
  revenue: number
  views: number
  wishlist: number
  // Status Tags
  status: 'active' | 'draft' | 'archived'
  is_trending: boolean
  is_best_seller: boolean
  is_low_stock: boolean
  is_growing: boolean
  // Social Commerce Generator
  instagram_caption: string | null
  facebook_post: string | null
  whatsapp_message: string | null
  hashtags: string | null
  short_ad_copy: string | null
  optimized_description: string | null
  call_to_action: string | null
  created_at: string
}

export interface GrowthSimulation {
  id: string
  user_id: string
  budget: number
  inventory: number
  current_monthly_revenue: number
  category: string
  forecast_revenue: number
  forecast_profit: number
  growth_potential: number
  business_advice: string | null
  created_at: string
}

export interface AIConversation {
  id: string
  user_id: string
  message: string
  response: string
  created_at: string
}

export interface BusinessSnapshot {
  id: string
  user_id: string
  business_health: number
  growth_score: number
  risk_score: number
  top_opportunity: string
  recommended_action: string
  summary: string
  created_at: string
}
