import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Download,
  Calendar,
  Users,
  Building,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

export default function ReportsModule({
  showToast
}) {
  const [activeTab, setActiveTab] = useState('summary'); // summary, mtuha, disease_burden, financial

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Hospital Analytics & MTUHA Reports</h1>
          <p className="text-xs text-gray-500 font-normal">Executive health indicators, Ministry of Health (MOH) MTUHA books, and revenue ledgers</p>
        </div>

        <button
          onClick={() => triggerToast("MTUHA Monthly Return exported to Excel.")}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export MTUHA report</span>
        </button>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'summary', label: 'Executive KPI Summary' },
          { id: 'mtuha', label: 'MTUHA Book 5 & 10' },
          { id: 'disease_burden', label: 'Top 10 Morbidity (ICD-10)' },
          { id: 'financial', label: 'Revenue & Payer Mix' }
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

      {/* TAB 1: EXECUTIVE KPI SUMMARY */}
      {activeTab === 'summary' && (
        <div className="space-y-4">
          {/* KPI Cards Row (Pure white cards, no borders) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-xs text-gray-500 font-normal">Total OPD Visits</span>
              <div className="text-xl font-normal text-gray-900 mt-2">1,842</div>
              <span className="text-[11px] text-emerald-600 font-normal mt-1">+8.4% this month</span>
            </div>
            <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-xs text-gray-500 font-normal">Admissions (IPD)</span>
              <div className="text-xl font-normal text-gray-900 mt-2">312</div>
              <span className="text-[11px] text-gray-400 font-normal mt-1">Avg stay: 3.4 days</span>
            </div>
            <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-xs text-gray-500 font-normal">Revenue Collected</span>
              <div className="text-xl font-normal text-gray-900 mt-2">
                <span className="text-xs text-gray-400 mr-1 font-normal">TZS</span>84.2M
              </div>
              <span className="text-[11px] text-emerald-600 font-normal mt-1">Cash + NHIF + Schemes</span>
            </div>
            <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-xs text-gray-500 font-normal">Bed Occupancy Rate</span>
              <div className="text-xl font-normal text-gray-900 mt-2">68.5%</div>
              <span className="text-[11px] text-gray-400 font-normal mt-1">Optimal utilization</span>
            </div>
          </div>

          {/* Department Performance Table Container */}
          <div className="bg-white rounded-2xl p-5 space-y-3">
            <div className="text-xs font-semibold text-gray-900">Department Volume & Service Delivery</div>
            <div className="overflow-x-auto rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                  <tr>
                    <th className="py-2.5 px-3">Service Point</th>
                    <th className="py-2.5 px-3">Patients Served</th>
                    <th className="py-2.5 px-3">Avg Wait Time</th>
                    <th className="py-2.5 px-3">Revenue (TZS)</th>
                    <th className="py-2.5 px-3 text-right">Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { dept: 'Clinical OPD (Doctors)', count: '1,420', wait: '18 min', rev: '28,400,000', perf: '96%' },
                    { dept: 'Pharmacy Dispensary', count: '1,190', wait: '8 min', rev: '32,150,000', perf: '98%' },
                    { dept: 'Health Laboratory', count: '890', wait: '25 min', rev: '14,200,000', perf: '94%' },
                    { dept: 'Radiology & Imaging', count: '310', wait: '30 min', rev: '9,450,000', perf: '91%' }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 font-medium text-gray-900">{row.dept}</td>
                      <td className="py-2.5 px-3 text-gray-700 font-mono">{row.count}</td>
                      <td className="py-2.5 px-3 text-gray-600">{row.wait}</td>
                      <td className="py-2.5 px-3 text-gray-900 font-mono">{row.rev}</td>
                      <td className="py-2.5 px-3 text-right text-emerald-700 font-medium">{row.perf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MTUHA */}
      {activeTab === 'mtuha' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">MTUHA National Health Indicators</h2>
            <p className="text-xs text-gray-400 font-normal">Tanzania Ministry of Health Health Management Information System (HMIS)</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-1">
              <span className="font-medium text-gray-800">MTUHA Book 5 (OPD Register)</span>
              <p className="text-[11px] text-gray-500">Under 5: 312 &bull; Over 5: 1,530 &bull; Total: 1,842</p>
            </div>
            <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-1">
              <span className="font-medium text-gray-800">MTUHA Book 10 (IPD Register)</span>
              <p className="text-[11px] text-gray-500">Admissions: 312 &bull; Discharges: 298 &bull; Deaths: 3</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DISEASE BURDEN */}
      {activeTab === 'disease_burden' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs">
          <div className="text-sm font-semibold text-gray-900">Top 10 Causes of Morbidity (ICD-10)</div>
          <div className="space-y-1.5 pt-2">
            {[
              { rank: 1, name: 'Malaria (Clinical & Confirmed)', code: 'B54', count: 482, pct: '26%' },
              { rank: 2, name: 'Upper Respiratory Tract Infection (URTI)', code: 'J06.9', count: 320, pct: '17%' },
              { rank: 3, name: 'Essential (Primary) Hypertension', code: 'I10', count: 215, pct: '12%' },
              { rank: 4, name: 'Urinary Tract Infection (UTI)', code: 'N39.0', count: 180, pct: '10%' },
              { rank: 5, name: 'Gastroenteritis & Diarrheal Diseases', code: 'A09', count: 140, pct: '8%' }
            ].map(d => (
              <div key={d.rank} className="p-2.5 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white text-[#2a52be] font-medium flex items-center justify-center text-[10px]">{d.rank}</span>
                  <span className="font-medium text-gray-900">{d.name}</span>
                  <span className="font-mono text-[10px] text-gray-400">({d.code})</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-gray-700">{d.count} cases</span>
                  <span className="font-medium text-[#2a52be]">{d.pct}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: FINANCIAL */}
      {activeTab === 'financial' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs">
          <div className="text-sm font-semibold text-gray-900">Revenue Breakdown by Payer Mix</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-400">National Health Insurance (NHIF)</span>
              <div className="text-sm font-semibold text-gray-900 mt-1">TZS 42,000,000 (50%)</div>
            </div>
            <div className="p-3 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-400">Direct Cash & Mobile Money</span>
              <div className="text-sm font-semibold text-gray-900 mt-1">TZS 28,400,000 (34%)</div>
            </div>
            <div className="p-3 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-400">Corporate Private Schemes</span>
              <div className="text-sm font-semibold text-gray-900 mt-1">TZS 13,800,000 (16%)</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
