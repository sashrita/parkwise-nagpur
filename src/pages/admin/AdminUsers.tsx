import React from 'react';
import { useApp } from '../../context/AppContext';

export const AdminUsers: React.FC = () => {
  const { users } = useApp();
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-slate-900">User Management</h1>
      <div className="bg-white border border-slate-200 rounded overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">Full Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-3 font-medium text-slate-900">{u.full_name}</td>
                <td className="p-3 text-slate-600">{u.email}</td>
                <td className="p-3 uppercase font-semibold text-slate-700">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
