import React from 'react';
import { useApp } from '../../context/AppContext';
import { formatTimeAgo } from '../../lib/availability';

export const AdminAuditLogs: React.FC = () => {
  const { auditLogs } = useApp();
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-slate-900">Audit Logs</h1>
      <div className="bg-white border border-slate-200 rounded overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">Time</th>
              <th className="p-3">Actor</th>
              <th className="p-3">Action</th>
              <th className="p-3">Entity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {auditLogs.map((l) => (
              <tr key={l.id}>
                <td className="p-3 text-slate-500">{formatTimeAgo(l.created_at)}</td>
                <td className="p-3 font-medium text-slate-900">{l.actor_name}</td>
                <td className="p-3 text-slate-700">{l.action}</td>
                <td className="p-3 font-mono text-slate-500">{l.entity_type}:{l.entity_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
