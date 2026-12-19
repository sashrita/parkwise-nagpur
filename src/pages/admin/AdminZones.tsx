import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LegalBadge } from '../../components/StatusBadge';
import { LegalStatus, VehicleType } from '../../types';

export const AdminZones: React.FC = () => {
  const { zones, addZone, updateZone, deleteZone } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [locality, setLocality] = useState('Sitabuldi');
  const [ward, setWard] = useState('Ward 18');
  const [lat, setLat] = useState('21.1458');
  const [lng, setLng] = useState('79.0882');
  const [vehicleType, setVehicleType] = useState<VehicleType>('both');
  const [capacity, setCapacity] = useState('40');
  const [legalStatus, setLegalStatus] = useState<LegalStatus>('pending');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addZone({
      name: name.trim(),
      locality,
      ward,
      latitude: Number(lat) || 21.1458,
      longitude: Number(lng) || 79.0882,
      vehicle_type: vehicleType,
      capacity: Number(capacity) || undefined,
      operating_hours: '08:00 - 22:00',
      fee: 'Unconfirmed',
      legal_status: legalStatus,
      source_name: 'Admin Manual Entry',
      is_demo: true,
    });
    setName('');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-900">Parking Zone Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-1.5 bg-civic-800 text-white text-xs font-medium px-3 py-2 rounded hover:bg-civic-700"
        >
          <Plus className="w-4 h-4" /> Add Parking Zone
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-white border border-slate-200 rounded p-4 grid md:grid-cols-3 gap-3 text-sm">
          <input
            required
            placeholder="Zone name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-slate-300 rounded px-3 py-1.5"
          />
          <input value={locality} onChange={(e) => setLocality(e.target.value)} placeholder="Locality" className="border border-slate-300 rounded px-3 py-1.5" />
          <input value={ward} onChange={(e) => setWard(e.target.value)} placeholder="Ward" className="border border-slate-300 rounded px-3 py-1.5" />
          <input value={lat} onChange={(e) => setLat(e.target.value)} placeholder="Latitude" className="border border-slate-300 rounded px-3 py-1.5" />
          <input value={lng} onChange={(e) => setLng(e.target.value)} placeholder="Longitude" className="border border-slate-300 rounded px-3 py-1.5" />
          <input value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="Capacity" type="number" className="border border-slate-300 rounded px-3 py-1.5" />
          <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value as VehicleType)} className="border border-slate-300 rounded px-3 py-1.5 bg-white">
            <option value="both">Both</option>
            <option value="two_wheeler">Two-wheeler</option>
            <option value="four_wheeler">Four-wheeler</option>
            <option value="other">Other</option>
          </select>
          <select value={legalStatus} onChange={(e) => setLegalStatus(e.target.value as LegalStatus)} className="border border-slate-300 rounded px-3 py-1.5 bg-white">
            <option value="pending">Pending Verification</option>
            <option value="verified">Verified by Municipal Authority</option>
            <option value="not_authorised">Not Authorised</option>
            <option value="rejected">Rejected</option>
          </select>
          <button type="submit" className="bg-civic-800 text-white rounded px-3 py-1.5 font-medium">
            Save Zone
          </button>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">Zone Name</th>
              <th className="p-3">Locality / Ward</th>
              <th className="p-3">Type</th>
              <th className="p-3">Capacity</th>
              <th className="p-3">Legal Status</th>
              <th className="p-3">Update Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {zones.map((z) => (
              <tr key={z.id}>
                <td className="p-3 font-medium text-slate-900">{z.name}</td>
                <td className="p-3 text-slate-600">{z.locality} &bull; {z.ward}</td>
                <td className="p-3 capitalize text-slate-600">{z.vehicle_type.replace('_', ' ')}</td>
                <td className="p-3 text-slate-600">{z.capacity ?? '-'}</td>
                <td className="p-3"><LegalBadge status={z.legal_status} /></td>
                <td className="p-3">
                  <select
                    value={z.legal_status}
                    onChange={(e) => updateZone(z.id, { legal_status: e.target.value as LegalStatus })}
                    className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                  >
                    <option value="verified">Verified</option>
                    <option value="pending">Pending</option>
                    <option value="not_authorised">Not Authorised</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td className="p-3">
                  <button
                    onClick={() => deleteZone(z.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete zone"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
