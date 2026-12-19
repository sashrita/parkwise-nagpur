import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { computeZoneAvailability, formatTimeAgo } from '../../lib/availability';
import { ParkingMap } from '../../components/ParkingMap';

export const AdminOverview: React.FC = () => {
  const { zones, reports, auditLogs } = useApp();
  const verified = zones.filter((z) => z.legal_status === 'verified').length;
  const pending = zones.filter((z) => z.legal_status === 'pending').length;
  const pendingReports = reports.filter((r) => r.status === 'pending_review').length;

  const stats = [
    { label: 'Total Parking Zones', value: zones.length },
    { label: 'Municipal Verified', value: verified },
    { label: 'Awaiting Verification', value: pending },
    { label: 'Reports Pending Review', value: pendingReports },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white border border-slate-200 rounded p-4">
            <div className="text-xs text-slate-500 font-medium">{s.label}</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded p-4">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">City Congestion &amp; Zone Overview</h2>
          <ParkingMap
            items={zones.map((z) => {
              const av = computeZoneAvailability(z, reports);
              return { zone: z, level: av.level, label: av.label };
            })}
            height="320px"
          />
        </div>
        <div className="bg-white border border-slate-200 rounded p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900">Recent Admin Activity</h2>
            <Link to="/admin/audit-logs" className="text-xs text-civic-700 font-medium">View all</Link>
          </div>
          <div className="space-y-2.5 text-xs flex-1">
            {auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="border-b border-slate-100 pb-2">
                <div className="font-medium text-slate-800">{log.action}</div>
                <div className="text-slate-400 mt-0.5">{log.actor_name} &bull; {formatTimeAgo(log.created_at)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
