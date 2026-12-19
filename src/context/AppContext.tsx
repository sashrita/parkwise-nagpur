import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AuditLog,
  DataSource,
  LegalStatus,
  ParkingReport,
  ParkingZone,
  ReportStatus,
  UserProfile,
} from '../types';
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_DATA_SOURCES,
  INITIAL_REPORTS,
  INITIAL_USERS,
  INITIAL_ZONES,
} from '../data/seedData';
import { isSupabaseConfigured } from '../lib/supabase';

const STORAGE_KEY = 'parkwise_nagpur_state_v1';

interface AppContextType {
  isDemoMode: boolean;
  zones: ParkingZone[];
  reports: ParkingReport[];
  dataSources: DataSource[];
  users: UserProfile[];
  auditLogs: AuditLog[];
  currentUser: UserProfile | null;
  loginDemo: (email: string, fullName?: string, role?: 'citizen' | 'admin') => void;
  logout: () => void;
  addZone: (zone: Omit<ParkingZone, 'id' | 'created_at' | 'updated_at'>) => void;
  updateZone: (id: string, patch: Partial<ParkingZone>) => void;
  deleteZone: (id: string) => void;
  submitReport: (report: Omit<ParkingReport, 'id' | 'submitted_at' | 'status' | 'user_id' | 'user_name'>) => { ok: boolean; error?: string };
  moderateReport: (id: string, status: ReportStatus) => void;
  addDataSource: (ds: Omit<DataSource, 'id' | 'imported_at'>) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupt storage
  }
  return null;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const saved = loadState();
  const [zones, setZones] = useState<ParkingZone[]>(saved?.zones ?? INITIAL_ZONES);
  const [reports, setReports] = useState<ParkingReport[]>(saved?.reports ?? INITIAL_REPORTS);
  const [dataSources, setDataSources] = useState<DataSource[]>(saved?.dataSources ?? INITIAL_DATA_SOURCES);
  const [users, setUsers] = useState<UserProfile[]>(saved?.users ?? INITIAL_USERS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(saved?.auditLogs ?? INITIAL_AUDIT_LOGS);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(saved?.currentUser ?? INITIAL_USERS[1]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ zones, reports, dataSources, users, auditLogs, currentUser })
      );
    } catch {
      // ignore quota errors
    }
  }, [zones, reports, dataSources, users, auditLogs, currentUser]);

  const appendLog = (action: string, entity_type: string, entity_id: string) => {
    const log: AuditLog = {
      id: `log-${Date.now()}`,
      actor_name: currentUser?.full_name ?? 'System',
      action,
      entity_type,
      entity_id,
      created_at: new Date().toISOString(),
    };
    setAuditLogs((prev) => [log, ...prev]);
  };

  const loginDemo = (email: string, fullName?: string, role: 'citizen' | 'admin' = 'citizen') => {
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUser(existing);
      return;
    }
    const newUser: UserProfile = {
      id: `u-${Date.now()}`,
      full_name: fullName?.trim() || email.split('@')[0],
      email,
      role,
      created_at: new Date().toISOString(),
    };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
  };

  const logout = () => setCurrentUser(null);

  const addZone = (zone: Omit<ParkingZone, 'id' | 'created_at' | 'updated_at'>) => {
    const nowIso = new Date().toISOString();
    const newZone: ParkingZone = {
      ...zone,
      id: `zone-${Date.now()}`,
      created_at: nowIso,
      updated_at: nowIso,
    };
    setZones((prev) => [newZone, ...prev]);
    appendLog(`Added parking zone "${newZone.name}"`, 'parking_zone', newZone.id);
  };

  const updateZone = (id: string, patch: Partial<ParkingZone>) => {
    setZones((prev) =>
      prev.map((z) => (z.id === id ? { ...z, ...patch, updated_at: new Date().toISOString() } : z))
    );
    const statusNote = patch.legal_status ? ` (legal status -> ${patch.legal_status})` : '';
    appendLog(`Updated zone ${id}${statusNote}`, 'parking_zone', id);
  };

  const deleteZone = (id: string) => {
    setZones((prev) => prev.filter((z) => z.id !== id));
    appendLog(`Archived/deleted zone ${id}`, 'parking_zone', id);
  };

  const submitReport: AppContextType['submitReport'] = (input) => {
    if (!currentUser) {
      return { ok: false, error: 'Please sign in before submitting a report.' };
    }
    // Basic duplicate/rate-limit prevention: 1 report per zone per user within 2 minutes
    const recentDup = reports.find(
      (r) =>
        r.user_id === currentUser.id &&
        r.parking_zone_id === input.parking_zone_id &&
        Date.now() - new Date(r.submitted_at).getTime() < 2 * 60 * 1000
    );
    if (recentDup) {
      return { ok: false, error: 'You already submitted a report for this location within the last 2 minutes.' };
    }

    const newReport: ParkingReport = {
      ...input,
      id: `rep-${Date.now().toString().slice(-5)}`,
      user_id: currentUser.id,
      user_name: currentUser.full_name,
      status: 'pending_review',
      submitted_at: new Date().toISOString(),
    };
    setReports((prev) => [newReport, ...prev]);
    appendLog(`Citizen submitted report ${newReport.id}`, 'parking_report', newReport.id);
    return { ok: true };
  };

  const moderateReport = (id: string, status: ReportStatus) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              reviewed_by: currentUser?.full_name ?? 'Admin',
              reviewed_at: new Date().toISOString(),
            }
          : r
      )
    );
    appendLog(`Marked report ${id} as ${status}`, 'parking_report', id);
  };

  const addDataSource = (ds: Omit<DataSource, 'id' | 'imported_at'>) => {
    const item: DataSource = {
      ...ds,
      id: `ds-${Date.now()}`,
      imported_at: new Date().toISOString().slice(0, 10),
    };
    setDataSources((prev) => [item, ...prev]);
    appendLog(`Registered data source "${item.name}"`, 'data_source', item.id);
  };

  const resetDemoData = () => {
    setZones(INITIAL_ZONES);
    setReports(INITIAL_REPORTS);
    setDataSources(INITIAL_DATA_SOURCES);
    setUsers(INITIAL_USERS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AppContext.Provider
      value={{
        isDemoMode: !isSupabaseConfigured,
        zones,
        reports,
        dataSources,
        users,
        auditLogs,
        currentUser,
        loginDemo,
        logout,
        addZone,
        updateZone,
        deleteZone,
        submitReport,
        moderateReport,
        addDataSource,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
