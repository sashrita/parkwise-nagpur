import React, { useState } from 'react';
import { ExternalLink, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDataSources: React.FC = () => {
  const { dataSources, addDataSource } = useApp();
  const [name, setName] = useState('');
  const [publisher, setPublisher] = useState('');
  const [url, setUrl] = useState('');
  const [licence, setLicence] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;
    addDataSource({
      name: name.trim(),
      dataset_type: 'External Reference',
      publisher: publisher.trim() || 'Unknown',
      source_url: url.trim(),
      licence: licence.trim() || 'Verify before reuse',
      verification_status: 'pending',
      description: 'Manually registered source.',
    });
    setName(''); setPublisher(''); setUrl(''); setLicence('');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-lg font-bold text-slate-900">Government &amp; Open Data Sources</h1>

      <div className="bg-white border border-slate-200 rounded overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="p-3">Source Name</th>
              <th className="p-3">Publisher</th>
              <th className="p-3">Licence / Terms</th>
              <th className="p-3">Status</th>
              <th className="p-3">Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {dataSources.map((ds) => (
              <tr key={ds.id}>
                <td className="p-3 font-medium text-slate-900">{ds.name}</td>
                <td className="p-3 text-slate-600">{ds.publisher}</td>
                <td className="p-3 text-slate-600">{ds.licence}</td>
                <td className="p-3 capitalize text-slate-700">{ds.verification_status}</td>
                <td className="p-3">
                  <a href={ds.source_url} target="_blank" rel="noreferrer" className="text-civic-700 inline-flex items-center gap-1 hover:underline">
                    Open <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleAdd} className="bg-white border border-slate-200 rounded p-4 grid md:grid-cols-5 gap-3 text-xs">
        <input required placeholder="Source Name" value={name} onChange={(e) => setName(e.target.value)} className="border border-slate-300 rounded px-2.5 py-1.5" />
        <input placeholder="Publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} className="border border-slate-300 rounded px-2.5 py-1.5" />
        <input required placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} className="border border-slate-300 rounded px-2.5 py-1.5" />
        <input placeholder="Licence" value={licence} onChange={(e) => setLicence(e.target.value)} className="border border-slate-300 rounded px-2.5 py-1.5" />
        <button className="bg-civic-800 text-white rounded px-3 py-1.5 font-medium inline-flex items-center justify-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Register
        </button>
      </form>
    </div>
  );
};
