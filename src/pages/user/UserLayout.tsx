import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Map, PlusCircle, User, Shield } from 'lucide-react';
import { Logo } from '../../components/Logo';

export const UserLayout: React.FC = () => (
  <div className="min-h-screen bg-slate-50 flex flex-col max-w-3xl mx-auto border-x border-slate-200 bg-white shadow-sm">
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <Link to="/app">
        <Logo />
      </Link>
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
          Demo Data
        </span>
        <Link
          to="/admin"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-civic-800 border border-slate-200 px-2.5 py-1 rounded"
        >
          <Shield className="w-3.5 h-3.5" />
          Admin
        </Link>
      </div>
    </header>

    <main className="flex-1 pb-20">
      <Outlet />
    </main>

    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl bg-white border-t border-slate-200 grid grid-cols-3 z-30">
      {[
        { to: '/app', label: 'Discover', icon: Map, end: true },
        { to: '/app/report', label: 'Report', icon: PlusCircle },
        { to: '/app/account', label: 'Account', icon: User },
      ].map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center py-2.5 text-xs font-medium ${
              isActive ? 'text-civic-800' : 'text-slate-500'
            }`
          }
        >
          <Icon className="w-5 h-5 mb-0.5" />
          {label}
        </NavLink>
      ))}
    </nav>
  </div>
);
