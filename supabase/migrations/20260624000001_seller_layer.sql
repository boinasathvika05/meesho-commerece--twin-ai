-- Add new columns to profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS language TEXT DEFAULT 'English';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bharat_mode BOOLEAN DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_demo_active BOOLEAN DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS business_category TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS experience_level TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS seller_connected BOOLEAN DEFAULT false;

-- Create seller_metrics table
CREATE TABLE IF NOT EXISTS public.seller_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  total_products INTEGER DEFAULT 0,
  total_orders INTEGER DEFAULT 0,
  total_revenue NUMERIC(10, 2) DEFAULT 0,
  total_returns INTEGER DEFAULT 0,
  average_rating NUMERIC(3, 2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS and Policies for seller_metrics
ALTER TABLE public.seller_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow individual read/write access on seller_metrics"
  ON public.seller_metrics FOR ALL USING (auth.uid() = user_id);
