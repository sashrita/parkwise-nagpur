export type VehicleType = 'two_wheeler' | 'four_wheeler' | 'both' | 'other';
export type LegalStatus = 'verified' | 'pending' | 'not_authorised' | 'rejected';
export type ReportStatus = 'pending_review' | 'approved' | 'rejected' | 'flagged';
export type AvailabilityLevel = 'available' | 'limited' | 'full' | 'unknown';
export type ConfidenceLevel = 'fresh' | 'recent' | 'stale' | 'unknown';
export type UserRole = 'citizen' | 'admin';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface ParkingZone {
  id: string;
  name: string;
  locality: string;
  ward: string;
  latitude: number;
  longitude: number;
  vehicle_type: VehicleType;
  capacity?: number;
  operating_hours?: string;
  fee?: string;
  legal_status: LegalStatus;
  source_name?: string;
  source_url?: string;
  is_demo?: boolean;
  created_at: string;
  updated_at: string;
}

export interface ParkingReport {
  id: string;
  user_id: string;
  user_name: string;
  parking_zone_id: string;
  zone_name: string;
  latitude: number;
  longitude: number;
  vehicle_type: 'two_wheeler' | 'four_wheeler' | 'other';
  reported_available_spaces?: number;
  is_full: boolean;
  status: ReportStatus;
  notes?: string;
  submitted_at: string;
  reviewed_by?: string;
  reviewed_at?: string;
}

export interface DataSource {
  id: string;
  name: string;
  dataset_type: string;
  publisher: string;
  source_url: string;
  licence: string;
  verification_status: 'verified' | 'reference' | 'pending';
  description: string;
  imported_at: string;
}

export interface AuditLog {
  id: string;
  actor_name: string;
  action: string;
  entity_type: string;
  entity_id: string;
  created_at: string;
}

export interface ZoneAvailability {
  level: AvailabilityLevel;
  confidence: ConfidenceLevel;
  label: string;
  estimatedSpaces?: number;
  lastUpdated?: string;
  minutesAgo?: number;
  reportCount: number;
}
