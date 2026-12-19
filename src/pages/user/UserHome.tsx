import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Navigation, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeZoneAvailability, formatTimeAgo, haversineKm } from '../../lib/availability';
import { ParkingMap } from '../../components/ParkingMap';
import { AvailabilityDot, LegalBadge } from '../../components/StatusBadge';
import { NAGPUR_CENTER } from '../../data/seedData';

const LOCALITIES = ['All', 'Sitabuldi', 'Dharampeth', 'Sadar', 'Civil Lines', 'Itwari', 'Cotton Market'];

export const UserHome: React.FC = () => {
  const { zones, reports } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [locality, setLocality] = useState('All');
  const [vehicleFilter, setVehicleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const enriched = useMemo(() => {
    return zones
      .map((zone) => {
        const availability = computeZoneAvailability(zone, reports);
        const distanceKm = haversineKm(NAGPUR_CENTER[0], NAGPUR_CENTER[1], zone.latitude, zone.longitude);
        return { zone, availability, distanceKm };
      })
      .filter(({ zone, availability }) => {
        const q = query.trim().toLowerCase();
        const matchQuery =
          !q ||
          zone.name.toLowerCase().includes(q) ||
          zone.locality.toLowerCase().includes(q) ||
          zone.ward.toLowerCase().includes(q);
        const matchLocality = locality === 'All' || zone.locality === locality;
        const matchVehicle =
          vehicleFilter === 'all' ||
          zone.vehicle_type === 'both' ||
          zone.vehicle_type === vehicleFilter;
        const matchStatus = statusFilter === 'all' || availability.level === statusFilter;
        return matchQuery && matchLocality && matchVehicle && matchStatus;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [zones, reports, query, locality, vehicleFilter, statusFilter]);

  return (
    <div className="p-4 space-y-4">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Where do you want to park? (e.g. Sitabuldi, Sadar)"
          className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-civic-700"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {LOCALITIES.map((loc) => (
          <button
            key={loc}
            onClick={() => setLocality(loc)}
            className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap border ${
              locality === loc
                ? 'bg-civic-800 text-white border-civic-800'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {loc}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <select
          value={vehicleFilter}
          onChange={(e) => setVehicleFilter(e.target.value)}
          className="text-xs border border-slate-300 rounded px-2.5 py-2 bg-white"
        >
          <option value="all">All Vehicles</option>
          <option value="two_wheeler">Two-wheeler</option>
          <option value="four_wheeler">Four-wheeler</option>
          <option value="other">Other</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs border border-slate-300 rounded px-2.5 py-2 bg-white"
        >
          <option value="all">All Availability</option>
          <option value="available">Recently Available</option>
          <option value="limited">Limited / Uncertain</option>
          <option value="full">Recently Full</option>
          <option value="unknown">Unknown / Stale</option>
        </select>
      </div>

      <ParkingMap
        items={enriched.map((e) => ({ zone: e.zone, level: e.availability.level, label: e.availability.label }))}
        height="300px"
        onSelectZone={(id) => navigate(`/app/zone/${id}`)}
      />

      <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-3 flex-wrap">
          <AvailabilityDot level="available" label="Available" />
          <AvailabilityDot level="limited" label="Limited" />
          <AvailabilityDot level="full" label="Full" />
          <AvailabilityDot level="unknown" label="Unknown/Stale" />
        </div>
        <span>{enriched.length} locations</span>
      </div>

      <p className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded p-2">
        Availability shown below is estimated from sample citizen reports for demonstration and is not verified real-time sensor data.
      </p>

      <div className="space-y-3">
        {enriched.length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-500 border border-dashed border-slate-300 rounded">
            No parking locations match your filters.
          </div>
        ) : (
          enriched.map(({ zone, availability, distanceKm }) => (
            <div
              key={zone.id}
              onClick={() => navigate(`/app/zone/${zone.id}`)}
              className="border border-slate-200 rounded p-3.5 bg-white hover:border-civic-700 cursor-pointer transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-sm text-slate-900">{zone.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {zone.locality} &bull; {zone.ward} &bull; {distanceKm.toFixed(1)} km away
                  </p>
                </div>
                <AvailabilityDot level={availability.level} label={availability.confidence} />
              </div>

              <div className="mt-2.5 flex items-center justify-between flex-wrap gap-2">
                <LegalBadge status={zone.legal_status} />
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {formatTimeAgo(availability.lastUpdated)}
                  </span>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${zone.latitude},${zone.longitude}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-civic-700 font-medium hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Route
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
