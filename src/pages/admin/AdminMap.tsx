import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { computeZoneAvailability } from '../../lib/availability';
import { ParkingMap } from '../../components/ParkingMap';

export const AdminMap: React.FC = () => {
  const { zones, reports } = useApp();
  const [picked, setPicked] = useState<[number, number] | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-900">GIS Map Management</h1>
        {picked && (
          <div className="text-xs font-mono bg-white border border-slate-300 px-3 py-1 rounded">
            Picked: {picked[0]}, {picked[1]}
          </div>
        )}
      </div>
      <div className="bg-white border border-slate-200 rounded p-4">
        <ParkingMap
          items={zones.map((z) => {
            const av = computeZoneAvailability(z, reports);
            return { zone: z, level: av.level, label: `${av.label} (${z.legal_status})` };
          })}
          height="500px"
          pickedCoords={picked}
          onPickCoords={(lat, lng) => setPicked([lat, lng])}
        />
      </div>
    </div>
  );
};
