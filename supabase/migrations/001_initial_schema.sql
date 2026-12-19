-- ParkWise Nagpur — Initial PostgreSQL / Supabase Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'citizen' CHECK (role IN ('citizen', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.parking_zones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  locality TEXT NOT NULL,
  ward TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('two_wheeler', 'four_wheeler', 'both', 'other')),
  capacity INTEGER,
  operating_hours TEXT,
  fee TEXT,
  legal_status TEXT NOT NULL DEFAULT 'pending' CHECK (legal_status IN ('verified', 'pending', 'not_authorised', 'rejected')),
  source_name TEXT,
  source_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.parking_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  parking_zone_id UUID REFERENCES public.parking_zones(id) ON DELETE CASCADE,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('two_wheeler', 'four_wheeler', 'other')),
  reported_available_spaces INTEGER,
  is_full BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review', 'approved', 'rejected', 'flagged')),
  notes TEXT,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reviewed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.parking_observations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parking_zone_id UUID NOT NULL REFERENCES public.parking_zones(id) ON DELETE CASCADE,
  available_spaces INTEGER,
  confidence TEXT NOT NULL CHECK (confidence IN ('high', 'medium', 'low', 'unknown')),
  observation_source TEXT NOT NULL,
  observed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.data_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  publisher TEXT NOT NULL,
  source_url TEXT NOT NULL,
  licence TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'reference' CHECK (verification_status IN ('verified', 'reference', 'pending')),
  description TEXT,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_parking_zones_locality ON public.parking_zones(locality);
CREATE INDEX IF NOT EXISTS idx_parking_zones_legal_status ON public.parking_zones(legal_status);
CREATE INDEX IF NOT EXISTS idx_parking_reports_zone ON public.parking_reports(parking_zone_id);
CREATE INDEX IF NOT EXISTS idx_parking_reports_submitted_at ON public.parking_reports(submitted_at DESC);

-- Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parking_zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parking_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parking_observations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read access for parking discovery
CREATE POLICY "Public read parking_zones" ON public.parking_zones FOR SELECT USING (true);
CREATE POLICY "Public read data_sources" ON public.data_sources FOR SELECT USING (true);
CREATE POLICY "Public read approved reports" ON public.parking_reports FOR SELECT USING (status = 'approved' OR auth.uid() = user_id);

-- Citizens can only insert their own reports and cannot self-escalate role
CREATE POLICY "Users insert own reports" ON public.parking_reports FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users read own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own name only" ON public.users FOR UPDATE USING (auth.uid() = id) WITH CHECK (role = (SELECT role FROM public.users WHERE id = auth.uid()));

-- Admin-only mutations (assumes JWT role or users.role lookup)
CREATE POLICY "Admins manage parking_zones" ON public.parking_zones FOR ALL USING (
  EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins manage reports" ON public.parking_reports FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins read audit_logs" ON public.audit_logs FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);
