import { ParkingReport, ParkingZone, ZoneAvailability } from '../types';

/**
 * Explainable prototype availability engine.
 * Rules:
 *  - Fresh report: < 15 minutes
 *  - Recent report: 15 - 60 minutes
 *  - Stale report: > 60 minutes
 *  - Unknown: no usable reports
 */
export function computeZoneAvailability(
  zone: ParkingZone,
  reports: ParkingReport[]
): ZoneAvailability {
  const usable = reports
    .filter((r) => r.parking_zone_id === zone.id && r.status !== 'rejected' && r.status !== 'flagged')
    .sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime());

  if (usable.length === 0) {
    return {
      level: 'unknown',
      confidence: 'unknown',
      label: 'Status unknown',
      reportCount: 0,
    };
  }

  const latest = usable[0];
  const diffMs = Date.now() - new Date(latest.submitted_at).getTime();
  const minutesAgo = Math.max(0, Math.round(diffMs / 60000));

  let confidence: ZoneAvailability['confidence'] = 'stale';
  if (minutesAgo < 15) confidence = 'fresh';
  else if (minutesAgo <= 60) confidence = 'recent';

  let level: ZoneAvailability['level'] = 'limited';
  let label = 'Limited / uncertain';

  if (confidence === 'stale') {
    level = 'unknown';
    label = 'Stale report';
  } else if (latest.is_full || latest.reported_available_spaces === 0) {
    level = 'full';
    label = 'Recently reported full';
  } else if (
    typeof latest.reported_available_spaces === 'number' &&
    latest.reported_available_spaces >= 5
  ) {
    level = 'available';
    label = 'Recently reported available';
  }

  return {
    level,
    confidence,
    label,
    estimatedSpaces: latest.is_full ? 0 : latest.reported_available_spaces,
    lastUpdated: latest.submitted_at,
    minutesAgo,
    reportCount: usable.length,
  };
}

export function formatTimeAgo(iso?: string): string {
  if (!iso) return 'No reports';
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
