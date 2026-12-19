import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Shield, ArrowRight } from 'lucide-react';
import { Logo } from '../components/Logo';

export const LandingPage: React.FC = () => (
  <div className="min-h-screen bg-slate-50 flex flex-col">
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <Logo />
      <span className="text-xs font-medium px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded">
        Demo Pilot Mode &bull; Synthetic Data
      </span>
    </header>
    <main className="flex-1 max-w-4xl mx-auto px-6 py-16 w-full">
      <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
        Find parking. Reduce congestion. Move smarter.
      </h1>
      <p className="mt-3 text-slate-600 max-w-2xl">
        ParkWise is a civic-tech urban parking intelligence platform built for Nagpur, Maharashtra.
        Choose an application experience below.
      </p>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <Link
          to="/app"
          className="bg-white border border-slate-200 rounded-md p-6 hover:border-civic-700 transition group"
        >
          <div className="w-10 h-10 rounded bg-civic-50 text-civic-800 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 flex items-center justify-between">
            Citizen Parking App
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-civic-700" />
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Mobile-first discovery for Sitabuldi, Dharampeth, Sadar, Civil Lines, Itwari &amp; Cotton Market with citizen reporting.
          </p>
        </Link>
        <Link
          to="/admin"
          className="bg-white border border-slate-200 rounded-md p-6 hover:border-civic-700 transition group"
        >
          <div className="w-10 h-10 rounded bg-slate-100 text-slate-800 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 flex items-center justify-between">
            Municipal Admin Portal
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-civic-700" />
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Manage parking zones, moderate citizen reports, review legal verification status, data sources, and demand analytics.
          </p>
        </Link>
      </div>
    </main>
  </div>
);
