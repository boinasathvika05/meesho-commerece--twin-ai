import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize the Gemini client safely
let ai: GoogleGenerativeAI | null = null
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  } catch (error) {
    console.error('Failed to initialize GoogleGenerativeAI client:', error)
  }
}

// Helper to clean JSON string from Gemini (sometimes it outputs markdown code blocks even if forbidden)
function cleanJsonResponse(text: string): string {
  let cleaned = text.trim()
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.substring(7)
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.substring(3)
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.substring(0, cleaned.length - 3)
  }
  return cleaned.trim()
}

export async function callGemini<T>(prompt: string, fallbackGenerator: () => T): Promise<T> {
  if (!ai) {
    console.log('Gemini API key not found. Using fallback mock generator.')
    return fallbackGenerator()
  }

  try {
    const model = ai.getGenerativeModel({ model: 'gemini-flash-latest' })
    const response = await model.generateContent(prompt)

    const text = response.response.text()
    if (!text) {
      throw new Error('Empty response from Gemini')
    }

    const cleanedText = cleanJsonResponse(text)
    return JSON.parse(cleanedText) as T
  } catch (error) {
    console.error('Gemini API error or JSON parse failure:', error)
    console.log('Falling back to mock generator...')
    return fallbackGenerator()
  }
}

// Fallback Generators
export function getMockValidation(name: string, category: string, costPrice: number, sellingPrice: number) {
  const profitMargin = ((sellingPrice - costPrice) / sellingPrice) * 100
  let demandScore = Math.floor(Math.random() * 25) + 70 // 70-95
  let competitionScore = Math.floor(Math.random() * 30) + 35 // 35-65
  let profitScore = Math.floor(Math.random() * 20) + 65 // 65-85

  if (category.toLowerCase().includes('ethnic') || category.toLowerCase().includes('fashion')) {
    demandScore += 5
    competitionScore += 10
  }

  if (profitMargin > 40) {
    profitScore += 10
  } else if (profitMargin < 15) {
    profitScore -= 15
  }

  const successProbability = Math.min(
    100,
    Math.max(10, Math.round((demandScore * 0.5 + profitScore * 0.3 + (100 - competitionScore) * 0.2)))
  )

  let recommendation: 'Launch' | 'Moderate Risk' | 'Avoid' = 'Moderate Risk'
  if (successProbability > 75) recommendation = 'Launch'
  if (successProbability < 50) recommendation = 'Avoid'

  return {
    demand_score: Math.min(100, Math.max(0, demandScore)),
    competition_score: Math.min(100, Math.max(0, competitionScore)),
    profit_score: Math.min(100, Math.max(0, profitScore)),
    success_probability: successProbability,
    recommendation,
    seasonal_trend: category.toLowerCase().includes('winter') ? 'High in Winter' : 'Year-round',
    target_audience_fit: 'Gen-Z & Millennials',
    best_selling_regions: 'Tier 1 & Tier 2 Cities',
    seasonal_opportunities: 'Pre-festive rush',
    festival_recommendations: 'Diwali, Eid, Wedding Season',
    risk_analysis: competitionScore > 60 ? 'High competition requires aggressive pricing.' : 'Low risk, good margin.',
    growth_potential: successProbability > 75 ? 'High' : 'Medium',
    suggested_marketing_strategy: 'Instagram Reels & Influencer Collabs',
    expected_monthly_revenue: `₹${(sellingPrice * 150).toLocaleString()} - ₹${(sellingPrice * 300).toLocaleString()}`,
    expected_conversion_rate: '3.5%'
  }
}

export function getMockMarketingContent(name: string, category: string) {
  return {
    instagram_caption: `Ready to upgrade your wardrobe? ✨ Presenting our premium ${name}! Crafted for comfort and designed to turn heads. Double tap if you love this look! 💖 Available at an exclusive price on Meesho. Shop via the link in bio! 🛍️`,
    facebook_post: `Start selling smarter and look fabulous! Introducing our brand new ${name} from the ${category} collection. High-quality fabric, premium finish, and super affordable pricing. Perfect for styling or gifting. Order yours today with free delivery and Cash on Delivery (COD) options! 🚚📦`,
    whatsapp_message: `*Exclusive Launch!* 📢\nCheck out the gorgeous *${name}*! 😍\n\n🔹 Premium quality & fit\n🔹 Pocket-friendly price\n🔹 Free COD & easy returns\n\nMessage me to order directly or shop before stocks run out! 👇🛒`,
    hashtags: `#MeeshoSellers # MeeshoFinds #${category.replace(/\s+/g, '')} #SupportSmallBusiness #AffordableFashion #TrendingProduct`,
    short_ad_copy: `Premium quality ${name} at unmatched prices. Shop now on Meesho and save big!`,
    optimized_description: `Elevate your lifestyle with the highly anticipated ${name}. Featuring an exquisite blend of top-tier materials and cutting-edge design, this product promises unparalleled durability and style. It is tailor-made to exceed your expectations while providing the best value in the market. Ideal for everyday use or as a premium gift.`,
    call_to_action: `Don't miss out—grab yours today before stocks run out!`
  }
}

export function getMockGrowthSimulation(budget: number, inventory: number, currentRevenue: number, category: string) {
  const multiplier = budget > 20000 ? 1.45 : budget > 5000 ? 1.25 : 1.12
  const forecast_revenue = Math.round(currentRevenue * multiplier + inventory * 150)
  const forecast_profit = Math.round((forecast_revenue - currentRevenue) * 0.35 + budget * 0.15)
  const growth_potential = Math.round(((forecast_revenue - currentRevenue) / Math.max(1, currentRevenue)) * 1000) / 10

  return {
    forecast_revenue,
    forecast_profit: Math.max(0, forecast_profit),
    growth_potential: Math.max(0, growth_potential),
    business_advice: `With your budget of ₹${budget.toLocaleString()} and a target of ${inventory} inventory units in ${category}, we suggest a strategic ramp-up. (1) Allocate 60% of budget to inventory sourcing and 40% to targeted local promotions. (2) Set up a WhatsApp broadcast list of your top 20 customers to clear initial stock. (3) Bundle slow-moving products to maintain healthy turnover rates and avoid capital lockup.`
  }
}

export function getMockBusinessAdvisor(message: string) {
  const msg = message.toLowerCase()

  if (msg.includes('sell') || msg.includes('what should i')) {
    return `Based on your profile and current Meesho market trends, here are the top 3 high-potential products to source right now:

1. **Women's Floral Kurtis (Ethnic Wear):** High search volume (up 42% this month) and excellent profit margins (35%-50%). Ideal for selling via WhatsApp groups.
2. **Artificial Pearl Jewelry Sets:** Extremely low shipping weight, minimal cost price (~₹80), and sells easily for ₹250+, giving you a **profit score of 85+**.
3. **Silicon Kitchen Organizer Trays:** A trending home utility product. Sells fast because of high household utility.

**Action Plan:** Source 15-20 units of Kurtis to validate demand before listing in bulk.`
  }

  if (msg.includes('drop') || msg.includes('sales dropping') || msg.includes('why are my sales')) {
    return `Looking at your sales trends, here are the most likely reasons for the drop and how to fix them:

1. **Out-of-Stock Listings:** If your product inventory dips to 0, Meesho's recommendation algorithm deprioritizes your listing. Keep safety stock levels at 5 units.
2. **Slow Dispatch Times:** Dispatching orders after 24 hours decreases your seller score. Aim to hand over orders to the courier partner within 12-18 hours.
3. **Pricing Pressure:** Check if competitors have listed similar items under your category at a slightly lower price point. A temporary 5% discount can restore your listing ranking.

**Recommended Action:** Run a 3-day promotion on your top 2 products to reignite sales velocity.`
  }

  if (msg.includes('hyderabad') || msg.includes('suggest products for hyderabad')) {
    return `Hyderabad has a highly vibrant market for traditional and fusion products. The top-selling items to target in Hyderabad are:

1. **Mangalagiri Cotton Dress Materials:** High demand for unstitched ethnic wear, especially in pastel colors.
2. **Hyderabadi Pearl Jewellery & Chokers:** Highly popular for wedding and festive seasons. Can be easily sourced wholesale from Charminar market.
3. **Kalamkari Print Handbags & Clutches:** Fuses modern utility with traditional art, appealing to college students and office workers.

**Pro-Tip:** Source items locally from wholesale markets in Hyderabad (like Begum Bazar or Laad Bazar) to keep cost price low and dispatch times immediate.`
  }

  return `Here is my analysis based on your shop history:
- **Product Margin Health:** Good. You average a healthy profit margin.
- **Immediate Recommendation:** Run a mock simulation with a budget of ₹10,000 to see potential profit gains.
- **Marketing Insight:** Use WhatsApp groups to share your generated WhatsApp campaign. WhatsApp orders convert 3x faster than random listing page visits.

Is there a specific product line or area of your business you want to optimize today?`
}

export function getMockBusinessSnapshot(productsCount: number, avgDemand: number, latestSimProfit: number) {
  // Compute some realistic figures based on actual seller stats
  const health = Math.min(100, Math.max(50, Math.round(70 + (productsCount * 3) + (avgDemand * 0.1))))
  const growth = Math.min(100, Math.max(40, Math.round(65 + (latestSimProfit > 0 ? 15 : 0))))
  const risk = Math.min(100, Math.max(10, Math.round(45 - (productsCount * 2))))

  return {
    business_health: health,
    growth_score: growth,
    risk_score: risk,
    top_opportunity: productsCount > 0 ? "Expand Ethnic Wear Inventory" : "Fashion Accessories & Jewellery",
    recommended_action: productsCount > 0 
      ? "Increase stock levels of your highest-demand product by 20% before the weekend."
      : "Add your first product in Shark Tank to receive automated AI audits.",
    summary: productsCount > 0 
      ? `Your business is showing promising signs with an average product success rating of ${avgDemand}%. Expanding catalog depth in high-success categories will optimize search visibility.`
      : "Your business is in the setup phase. Uploading products and configuring simulations will allow the AI engine to generate detailed performance forecasts."
  }
}
