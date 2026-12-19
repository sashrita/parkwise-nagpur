import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  FileText,
  Map,
  BarChart3,
  Users,
  Database,
  ScrollText,
  Settings,
  ArrowLeft,
} from 'lucide-react';
import { Logo } from '../../components/Logo';

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/zones', label: 'Parking Zones', icon: MapPin },
  { to: '/admin/reports', label: 'Reports', icon: FileText },
  { to: '/admin/map', label: 'Map Management', icon: Map },
  { to: '/admin/analytics', label: 'Demand Analytics', icon: BarChart3 },
  { to: '/admin/users', label: 'User Management', icon: Users },
  { to: '/admin/data-sources', label: 'Data Sources', icon: Database },
  { to: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export const AdminLayout: React.FC = () => (
  <div className="min-h-screen flex bg-slate-100">
    <aside className="w-60 bg-slate-900 text-slate-200 flex flex-col shrink-0">
      <div className="p-4 border-b border-slate-800 bg-white">
        <Logo />
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded text-sm font-medium transition ${
                isActive ? 'bg-civic-700 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-slate-800">
        <Link to="/app" className="flex items-center gap-2 text-xs text-slate-300 hover:text-white px-2 py-1.5">
          <ArrowLeft className="w-3.5 h-3.5" /> Switch to Citizen App
        </Link>
      </div>
    </aside>
    <div className="flex-1 flex flex-col min-w-0">
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-800">Municipal Parking Operations — Nagpur</div>
        <span className="text-xs px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200 font-medium">
          Prototype Admin &bull; Synthetic Demo Data
        </span>
      </header>
      <main className="p-6 flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  </div>
);
