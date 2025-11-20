-- Missing Tables for Grant Expedition
-- Run this in your Supabase SQL Editor to add the meetings and newsletter tables

-- Meetings Table
CREATE TABLE IF NOT EXISTS public.meetings (
  meeting_id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  client_id           integer REFERENCES public.client_users(client_id) ON DELETE SET NULL,
  name                varchar(255) NOT NULL,
  email               varchar(255) NOT NULL,
  phone               varchar(50),
  meeting_date        date NOT NULL,
  meeting_time        varchar(50) NOT NULL,
  timezone            varchar(100),
  notes               text,
  status              varchar(50) NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Create indexes for meetings
CREATE INDEX IF NOT EXISTS idx_meeting_date ON public.meetings(meeting_date);
CREATE INDEX IF NOT EXISTS idx_meeting_status ON public.meetings(status);
CREATE INDEX IF NOT EXISTS idx_meeting_email ON public.meetings(email);

-- Enable RLS for meetings
ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to create meetings
CREATE POLICY "Anyone can create meetings"
  ON public.meetings
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Allow authenticated users to view meetings
CREATE POLICY "Authenticated users can view meetings"
  ON public.meetings
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Allow authenticated users to update meetings
CREATE POLICY "Authenticated users can update meetings"
  ON public.meetings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Newsletter Subscriptions Table
CREATE TABLE IF NOT EXISTS public.newsletter_subscriptions (
  subscription_id     integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email               varchar(255) NOT NULL UNIQUE,
  subscribed          boolean NOT NULL DEFAULT true,
  created_at          timestamptz NOT NULL DEFAULT now(),
  unsubscribed_at     timestamptz
);

-- Create indexes for newsletter
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON public.newsletter_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribed ON public.newsletter_subscriptions(subscribed);

-- Enable RLS for newsletter
ALTER TABLE public.newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to subscribe
CREATE POLICY "Anyone can subscribe to newsletter"
  ON public.newsletter_subscriptions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Allow anyone to update their subscription
CREATE POLICY "Anyone can update newsletter subscription"
  ON public.newsletter_subscriptions
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- Policy: Allow authenticated users to view all subscriptions
CREATE POLICY "Authenticated users can view newsletter subscriptions"
  ON public.newsletter_subscriptions
  FOR SELECT
  TO authenticated
  USING (true);

-- Grant permissions
GRANT INSERT ON public.meetings TO anon;
GRANT SELECT, UPDATE ON public.meetings TO authenticated;

GRANT INSERT, UPDATE ON public.newsletter_subscriptions TO anon;
GRANT SELECT ON public.newsletter_subscriptions TO authenticated;

-- Add comments for documentation
COMMENT ON TABLE public.meetings IS 'Stores scheduled virtual meetings with clients';
COMMENT ON TABLE public.newsletter_subscriptions IS 'Stores email newsletter subscriptions';
