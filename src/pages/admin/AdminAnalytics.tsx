import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useApp } from '../../context/AppContext';

export const AdminAnalytics: React.FC = () => {
  const { zones, reports } = useApp();

  const localityCounts: Record<string, number> = {};
  zones.forEach((z) => {
    localityCounts[z.locality] = (localityCounts[z.locality] || 0) + 1;
  });
  const localityData = Object.entries(localityCounts).map(([name, count]) => ({ name, count }));

  const reportByStatus: Record<string, number> = {};
  reports.forEach((r) => {
    reportByStatus[r.status] = (reportByStatus[r.status] || 0) + 1;
  });
  const statusData = Object.entries(reportByStatus).map(([name, count]) => ({ name: name.replace('_', ' '), count }));

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-bold text-slate-900">Demand &amp; Activity Analytics</h1>
      <p className="text-xs text-slate-500">
        Charts reflect registered demo records and citizen reports only. No traffic counts are fabricated.
      </p>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded p-4">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Registered Zones by Locality</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={localityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#1e3a8a" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded p-4">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Citizen Reports by Review Status</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
