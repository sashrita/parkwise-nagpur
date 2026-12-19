import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { LandingPage } from './pages/LandingPage';
import { UserLayout } from './pages/user/UserLayout';
import { UserHome } from './pages/user/UserHome';
import { ParkingDetail } from './pages/user/ParkingDetail';
import { ReportPage } from './pages/user/ReportPage';
import { AccountPage } from './pages/user/AccountPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminZones } from './pages/admin/AdminZones';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminMap } from './pages/admin/AdminMap';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminDataSources } from './pages/admin/AdminDataSources';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminAuditLogs } from './pages/admin/AdminAuditLogs';
import { AdminSettings } from './pages/admin/AdminSettings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <BrowserRouter>
          <Route path="/" element={<LandingPage />} />

          <Route path="/app" element={<UserLayout />}>
            <Route index element={<UserHome />} />
            <Route path="zone/:id" element={<ParkingDetail />} />
            <Route path="report" element={<ReportPage />} />
            <Route path="account" element={<AccountPage />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="zones" element={<AdminZones />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="map" element={<AdminMap />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="data-sources" element={<AdminDataSources />} />
            <Route path="audit-logs" element={<AdminAuditLogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </BrowserRouter>
      </BrowserRouter>
    </AppProvider>
  );
}
