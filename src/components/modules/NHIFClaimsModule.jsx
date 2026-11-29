import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Send,
  Eye,
  FileSpreadsheet,
  AlertCircle,
  Search,
  Filter
} from 'lucide-react';

const INITIAL_CLAIMS = [
  { id: 'CLM-001', patient: 'AMINA SALUM SAID', cardNo: '101102077629', folio: 'White Folio (OPD)', amount: 48000, date: '2026-11-28', status: 'Pending Submission', items: 'Consultation + FBP + Amoxclav' },
  { id: 'CLM-002', patient: 'REHEMA JOHN SHAYO', cardNo: '101108849201', folio: 'Green Folio (IPD)', amount: 185000, date: '2026-11-27', status: 'Submitted & Staged', items: 'Admission 3 days + Lab + Ultrasound' },
  { id: 'CLM-003', patient: 'MWALIMU ALLY BAKARI', cardNo: '101104432190', folio: 'White Folio (OPD)', amount: 32000, date: '2026-11-26', status: 'Reconciled / Paid', items: 'Consultation + Anti-hypertensive Rx' },
  { id: 'CLM-004', patient: 'FATMA JUMA SELEMANI', cardNo: '101109923812', folio: 'Orange Folio (Surgery)', amount: 320000, date: '2026-11-25', status: 'Pending Submission', items: 'Minor Theatre Procedure + Consumables' }
];

export default function NHIFClaimsModule({
  onOpenPatientFile,
  showToast
}) {
  const [claims, setClaims] = useState(INITIAL_CLAIMS);
  const [activeTab, setActiveTab] = useState('pending'); // pending, submitted, reconciled
  const [searchQuery, setSearchQuery] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleSubmitClaim = (claimId) => {
    const updated = claims.map(c =>
      c.id === claimId ? { ...c, status: 'Submitted & Staged' } : c
    );
    setClaims(updated);
    triggerToast(`Electronic claim ${claimId} submitted to NHIF Gateway API.`);
  };

  const handleBatchSubmit = () => {
    const updated = claims.map(c => ({ ...c, status: 'Submitted & Staged' }));
    setClaims(updated);
    triggerToast('All pending NHIF claims submitted in electronic batch.');
  };

  const filteredClaims = claims.filter(c => {
    const q = searchQuery.toLowerCase();
    const match = c.patient.toLowerCase().includes(q) || c.cardNo.includes(q) || c.id.toLowerCase().includes(q);
    if (!match) return false;
    if (activeTab === 'pending') return c.status.includes('Pending');
    if (activeTab === 'submitted') return c.status.includes('Submitted');
    if (activeTab === 'reconciled') return c.status.includes('Reconciled');
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">NHIF Claims & Pre-Authorization</h1>
          <p className="text-xs text-gray-500 font-normal">Electronic folio submission, tariff code matching, and reconciliation</p>
        </div>

        <button
          onClick={handleBatchSubmit}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-medium rounded-lg transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Submit batch to NHIF</span>
        </button>
      </div>

      {/* Main Tab Rail */}
      <div className="flex items-center justify-between flex-wrap gap-2 bg-white  rounded-2xl">
        <div className="main-tab-rail flex-1">
          {[
            { id: 'pending', label: 'Pending Submission' },
            { id: 'submitted', label: 'Submitted to Portal' },
            { id: 'reconciled', label: 'Reconciled Ledgers' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`main-tab-item ${
                activeTab === tab.id ? 'main-tab-item-active' : 'main-tab-item-inactive'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative pr-1">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search patient, card no..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-[#f0f3f8] text-gray-700 placeholder-gray-400 rounded-lg border-0 outline-none"
          />
        </div>
      </div>

      {/* Claims Table Container (Pure White Card, No Border) */}
      <div className="bg-white rounded-2xl p-5 space-y-3 md:h-[80vh]">
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
              <tr>
                <th className="py-2.5 px-3">Claim Folio</th>
                <th className="py-2.5 px-3">Patient Name</th>
                <th className="py-2.5 px-3">NHIF Card No</th>
                <th className="py-2.5 px-3">Services Included</th>
                <th className="py-2.5 px-3">Claim Amount</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredClaims.map(c => (
                <tr key={c.id} className="hover:bg-[#f8fafd] transition">
                  <td className="py-2.5 px-3">
                    <div className="font-mono font-medium text-gray-900">{c.id}</div>
                    <div className="text-[10px] text-gray-400">{c.folio}</div>
                  </td>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{c.patient}</td>
                  <td className="py-2.5 px-3 font-mono text-gray-600">{c.cardNo}</td>
                  <td className="py-2.5 px-3 text-gray-600 truncate max-w-xs">{c.items}</td>
                  <td className="py-2.5 px-3 font-mono font-medium text-gray-900">
                    TZS {c.amount.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      c.status.includes('Reconciled')
                        ? 'bg-emerald-50 text-emerald-700'
                        : c.status.includes('Submitted')
                        ? 'bg-blue-50 text-[#2a52be]'
                        : 'bg-amber-50 text-amber-800'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    {c.status.includes('Pending') ? (
                      <button
                        onClick={() => handleSubmitClaim(c.id)}
                        className="px-3 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-md font-semibold rounded-lg transition"
                      >
                        Submit
                      </button>
                    ) : (
                      <button
                        onClick={() => triggerToast(`Folio ${c.id} audit details viewed.`)}
                        className="px-3 py-1 bg-[#f0f3f8] text-gray-700 text-[11px] font-normal rounded-lg"
                      >
                        Folio Detail
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
