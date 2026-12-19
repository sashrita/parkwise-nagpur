import React, { useState } from 'react';
import { LogOut, UserCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatTimeAgo } from '../../lib/availability';

export const AccountPage: React.FC = () => {
  const { currentUser, reports, loginDemo, logout } = useApp();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  if (!currentUser) {
    return (
      <div className="p-4 space-y-4">
        <h1 className="text-lg font-bold text-slate-900">Sign In / Sign Up</h1>
        <p className="text-xs text-slate-500">Demo mode authentication is persisted locally in your browser.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) loginDemo(email.trim(), name.trim(), 'citizen');
          }}
          className="space-y-3 bg-slate-50 border border-slate-200 p-4 rounded"
        >
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          />
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          />
          <button className="w-full bg-civic-800 text-white text-sm font-medium py-2 rounded hover:bg-civic-700">
            Continue as Citizen
          </button>
        </form>
        <button
          onClick={() => loginDemo('aarav@example.in', 'Aarav Kulkarni', 'citizen')}
          className="w-full border border-slate-300 text-slate-700 text-xs font-medium py-2 rounded hover:bg-slate-50"
        >
          Quick Demo Citizen Login (Aarav Kulkarni)
        </button>
      </div>
    );
  }

  const myReports = reports.filter((r) => r.user_id === currentUser.id);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-civic-100 text-civic-800 flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="font-semibold text-sm text-slate-900">{currentUser.full_name}</div>
            <div className="text-xs text-slate-500">{currentUser.email}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="inline-flex items-center gap-1 text-xs font-medium text-red-700 border border-red-200 px-2.5 py-1.5 rounded hover:bg-red-50"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-900 mb-2">My Submitted Reports ({myReports.length})</h2>
        <div className="space-y-2">
          {myReports.length === 0 ? (
            <p className="text-xs text-slate-500">You have not submitted any reports yet.</p>
          ) : (
            myReports.map((r) => (
              <div key={r.id} className="border border-slate-200 rounded p-3 text-xs bg-white">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-900">{r.zone_name}</span>
                  <span className="text-slate-500">{formatTimeAgo(r.submitted_at)}</span>
                </div>
                <div className="text-slate-600 mt-1">
                  {r.is_full ? 'Full' : `${r.reported_available_spaces} spaces`} &bull; Status: {r.status.replace('_', ' ')}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
