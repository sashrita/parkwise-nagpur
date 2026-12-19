import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ParkingMap } from '../../components/ParkingMap';

export const ReportPage: React.FC = () => {
  const { zones, currentUser, submitReport } = useApp();
  const [params] = useSearchParams();
  const [zoneId, setZoneId] = useState(params.get('zoneId') || zones[0]?.id || '');
  const [vehicleType, setVehicleType] = useState<'two_wheeler' | 'four_wheeler' | 'other'>('two_wheeler');
  const [isFull, setIsFull] = useState(false);
  const [spaces, setSpaces] = useState('5');
  const [notes, setNotes] = useState('');
  const [picked, setPicked] = useState<[number, number] | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const selectedZone = zones.find((z) => z.id === zoneId) ?? zones[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedZone) return;
    const res = submitReport({
      parking_zone_id: selectedZone.id,
      zone_name: selectedZone.name,
      latitude: picked?.[0] ?? selectedZone.latitude,
      longitude: picked?.[1] ?? selectedZone.longitude,
      vehicle_type: vehicleType,
      reported_available_spaces: isFull ? 0 : Math.max(0, Number(spaces) || 0),
      is_full: isFull,
      notes: notes.trim() || undefined,
    });
    if (res.ok) {
      setFeedback({ ok: true, msg: 'Thank you! Your report has been saved and queued for municipal review.' });
      setNotes('');
    } else {
      setFeedback({ ok: false, msg: res.error || 'Could not submit report.' });
    }
  };

  if (!currentUser) {
    return (
      <div className="p-6 text-center space-y-3">
        <h2 className="font-semibold text-slate-900">Sign in required to submit reports</h2>
        <p className="text-sm text-slate-600">Guest access is available for viewing the parking map.</p>
        <Link to="/app/account" className="inline-block bg-civic-800 text-white text-sm font-medium px-4 py-2 rounded">
          Go to Account
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Submit Availability Report</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Citizen reports help estimate demand but never change legal verification status.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded border text-xs flex items-center gap-2 ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.ok && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          {feedback.msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Parking Location</label>
          <select
            value={zoneId}
            onChange={(e) => setZoneId(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          >
            {zones.map((z) => (
              <option key={z.id} value={z.id}>
                {z.name} ({z.locality})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Vehicle Type</label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value as any)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
            >
              <option value="two_wheeler">Two-wheeler</option>
              <option value="four_wheeler">Four-wheeler</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Estimated Available Spaces</label>
            <input
              type="number"
              min={0}
              disabled={isFull}
              value={isFull ? '0' : spaces}
              onChange={(e) => setSpaces(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm disabled:bg-slate-100"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={isFull} onChange={(e) => setIsFull(e.target.checked)} />
          This area currently appears completely full
        </label>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Optional Note</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Narrow lane due to market stall"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Tap map to refine pin (optional; your precise location is never shown publicly)
          </label>
          <ParkingMap
            items={selectedZone ? [{ zone: selectedZone, level: 'unknown', label: selectedZone.name }] : []}
            height="190px"
            pickedCoords={picked}
            onPickCoords={(lat, lng) => setPicked([lat, lng])}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-civic-800 text-white text-sm font-medium py-2.5 rounded hover:bg-civic-700"
        >
          Submit Citizen Report
        </button>
      </form>
    </div>
  );
};
