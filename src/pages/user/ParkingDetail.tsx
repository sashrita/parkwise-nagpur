import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Navigation, Clock, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeZoneAvailability, formatTimeAgo } from '../../lib/availability';
import { ParkingMap } from '../../components/ParkingMap';
import { AvailabilityDot, LegalBadge } from '../../components/StatusBadge';

export const ParkingDetail: React.FC = () => {
  const { id } = useParams();
  const { zones, reports } = useApp();
  const zone = zones.find((z) => z.id === id);

  if (!zone) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-600">Parking location not found.</p>
        <Link to="/app" className="text-civic-700 text-sm font-medium mt-2 inline-block">
          Back to Discovery
        </Link>
      </div>
    );
  }

  const availability = computeZoneAvailability(zone, reports);
  const zoneReports = reports
    .filter((r) => r.parking_zone_id === zone.id)
    .sort((a, b) => new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime());

  return (
    <div className="p-4 space-y-4">
      <Link to="/app" className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900">
        <ArrowLeft className="w-4 h-4" /> Back to map
      </Link>

      <div>
        <h1 className="text-lg font-bold text-slate-900">{zone.name}</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          {zone.locality} &bull; {zone.ward}
        </p>
        <div className="mt-2 flex flex-wrap gap-2 items-center">
          <LegalBadge status={zone.legal_status} />
          <AvailabilityDot level={availability.level} label={`${availability.label} (${availability.confidence})`} />
        </div>
      </div>

      <ParkingMap
        items={[{ zone, level: availability.level, label: availability.label }]}
        height="220px"
        center={[zone.latitude, zone.longitude]}
        zoom={15}
      />

      <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 border border-slate-200 rounded p-3">
        <div>
          <div className="text-slate-500">Vehicle Type</div>
          <div className="font-semibold text-slate-900 capitalize mt-0.5">{zone.vehicle_type.replace('_', ' ')}</div>
        </div>
        <div>
          <div className="text-slate-500">Capacity</div>
          <div className="font-semibold text-slate-900 mt-0.5">{zone.capacity ?? 'Unknown'}</div>
        </div>
        <div>
          <div className="text-slate-500">Estimated Available</div>
          <div className="font-semibold text-slate-900 mt-0.5">
            {availability.estimatedSpaces !== undefined ? availability.estimatedSpaces : 'Unknown'}
          </div>
        </div>
        <div>
          <div className="text-slate-500">Last Updated</div>
          <div className="font-semibold text-slate-900 mt-0.5">{formatTimeAgo(availability.lastUpdated)}</div>
        </div>
        <div>
          <div className="text-slate-500">Operating Hours</div>
          <div className="font-semibold text-slate-900 mt-0.5">{zone.operating_hours ?? 'Not specified'}</div>
        </div>
        <div>
          <div className="text-slate-500">Fee (if known)</div>
          <div className="font-semibold text-slate-900 mt-0.5">{zone.fee ?? 'Unconfirmed'}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${zone.latitude},${zone.longitude}`}
          target="_blank"
          rel="noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-civic-800 text-white text-sm font-medium py-2.5 rounded hover:bg-civic-700"
        >
          <Navigation className="w-4 h-4" /> Get Directions
        </a>
        <Link
          to={`/app/report?zoneId=${zone.id}`}
          className="flex-1 inline-flex items-center justify-center gap-2 border border-civic-800 text-civic-800 text-sm font-medium py-2.5 rounded hover:bg-civic-50"
        >
          Submit Report
        </Link>
      </div>

      <div className="flex gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded p-3">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          Availability is indicative and may change. Please follow local traffic rules and official parking signage.
        </span>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-900 mb-2">Recent Citizen Reports ({zoneReports.length})</h2>
        <div className="space-y-2">
          {zoneReports.length === 0 ? (
            <p className="text-xs text-slate-500">No reports submitted for this location yet.</p>
          ) : (
            zoneReports.map((r) => (
              <div key={r.id} className="border border-slate-200 rounded p-3 text-xs bg-white">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">
                    {r.is_full ? 'Reported Full' : `${r.reported_available_spaces ?? '?'} spaces estimated`}
                  </span>
                  <span className="text-slate-500 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {formatTimeAgo(r.submitted_at)}
                  </span>
                </div>
                {r.notes && <p className="text-slate-600 mt-1">{r.notes}</p>}
                <div className="text-[11px] text-slate-400 mt-1">
                  Vehicle: {r.vehicle_type.replace('_', ' ')} &bull; Status: {r.status.replace('_', ' ')}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
