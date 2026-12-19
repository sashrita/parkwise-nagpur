import React from 'react';
import { ShieldCheck, Clock, AlertTriangle, XCircle } from 'lucide-react';
import { AvailabilityLevel, LegalStatus } from '../types';

export const LegalBadge: React.FC<{ status: LegalStatus }> = ({ status }) => {
  const styles: Record<LegalStatus, { cls: string; label: string; Icon: any }> = {
    verified: { cls: 'bg-emerald-50 text-emerald-800 border-emerald-200', label: 'Municipal Verified', Icon: ShieldCheck },
    pending: { cls: 'bg-amber-50 text-amber-800 border-amber-200', label: 'Pending Verification', Icon: Clock },
    not_authorised: { cls: 'bg-slate-100 text-slate-700 border-slate-300', label: 'Citizen Reported / Unverified', Icon: AlertTriangle },
    rejected: { cls: 'bg-red-50 text-red-800 border-red-200', label: 'Not Authorised', Icon: XCircle },
  };
  const { cls, label, Icon } = styles[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-xs font-medium ${cls}`}>
      <Icon className="w-3.5 h-3.5" />
      {label}
    </span>
  );
};

export const AvailabilityDot: React.FC<{ level: AvailabilityLevel; label?: string }> = ({ level, label }) => {
  const map: Record<AvailabilityLevel, { dot: string; text: string }> = {
    available: { dot: 'bg-emerald-600', text: 'text-emerald-700' },
    limited: { dot: 'bg-amber-500', text: 'text-amber-700' },
    full: { dot: 'bg-red-600', text: 'text-red-700' },
    unknown: { dot: 'bg-slate-400', text: 'text-slate-600' },
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${map[level].text}`}>
      <span className={`w-2.5 h-2.5 rounded-full ${map[level].dot}`} />
      {label}
    </span>
  );
};
