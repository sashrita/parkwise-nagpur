import React from 'react';
import { useApp } from '../../context/AppContext';

export const AdminSettings: React.FC = () => {
  const { isDemoMode, resetDemoData } = useApp();
  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-lg font-bold text-slate-900">Platform Settings</h1>
      <div className="bg-white border border-slate-200 rounded p-4 space-y-2 text-sm">
        <div className="font-semibold text-slate-900">Database Connection</div>
        <p className="text-xs text-slate-600">
          Current mode: <strong>{isDemoMode ? 'Local Demo Mode (localStorage)' : 'Supabase PostgreSQL'}</strong>
        </p>
        <p className="text-xs text-slate-500">
          To connect Supabase, copy <code>.env.example</code> to <code>.env</code> and configure <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.
        </p>
      </div>
      <div className="bg-white border border-slate-200 rounded p-4 space-y-2 text-sm">
        <div className="font-semibold text-slate-900">Reset Demo Data</div>
        <p className="text-xs text-slate-600">Restore all sample Nagpur parking zones, reports, and audit logs to defaults.</p>
        <button
          onClick={resetDemoData}
          className="bg-red-700 text-white text-xs font-medium px-3 py-2 rounded hover:bg-red-800"
        >
          Reset Demo Database
        </button>
      </div>
    </div>
  );
};
