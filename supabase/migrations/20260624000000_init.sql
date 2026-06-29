-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Create products table
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  cost_price NUMERIC(10, 2) NOT NULL,
  selling_price NUMERIC(10, 2) NOT NULL,
  description TEXT,
  image_url TEXT,
  -- Shark Tank Analysis fields
  demand_score INTEGER,
  competition_score INTEGER,
  profit_score INTEGER,
  success_probability INTEGER,
  recommendation TEXT,
  -- Social Marketing Copy fields
  instagram_caption TEXT,
  facebook_post TEXT,
  whatsapp_message TEXT,
  hashtags TEXT,
  short_ad_copy TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Create growth_simulations table
CREATE TABLE IF NOT EXISTS public.growth_simulations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  budget NUMERIC(10, 2) NOT NULL,
  inventory INTEGER NOT NULL,
  current_monthly_revenue NUMERIC(10, 2) NOT NULL,
  category TEXT NOT NULL,
  forecast_revenue NUMERIC(10, 2) NOT NULL,
  forecast_profit NUMERIC(10, 2) NOT NULL,
  growth_potential NUMERIC(10, 2) NOT NULL,
  business_advice TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Create ai_conversations table
CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  response TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Create business_snapshots table
CREATE TABLE IF NOT EXISTS public.business_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_health INTEGER NOT NULL,
  growth_score INTEGER NOT NULL,
  risk_score INTEGER NOT NULL,
  top_opportunity TEXT NOT NULL,
  recommended_action TEXT NOT NULL,
  summary TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.growth_simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_snapshots ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies
CREATE POLICY "Allow individual read/write access on profiles"
  ON public.profiles FOR ALL USING (auth.uid() = id);

CREATE POLICY "Allow individual read/write access on products"
  ON public.products FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Allow individual read/write access on growth_simulations"
  ON public.growth_simulations FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Allow individual read/write access on ai_conversations"
  ON public.ai_conversations FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Allow individual read/write access on business_snapshots"
  ON public.business_snapshots FOR ALL USING (auth.uid() = user_id);

-- Create profile trigger for automatic registration on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
