import React, { useState } from 'react';
import {
  Settings,
  Building,
  Shield,
  Save,
  CheckCircle2,
  Database,
  Lock,
  Download
} from 'lucide-react';

export default function SettingsModule({
  showToast
}) {
  const [activeTab, setActiveTab] = useState('profile'); // profile, billing, security, backup
  
  const [facility, setFacility] = useState({
    name: 'Fahari National Hospital',
    code: '101102077629',
    tenant: 'SC9408',
    phone: '022-2600621',
    email: 'info@faharinational.go.tz',
    address: 'Plot 14, Msimbazi Street, Dar es Salaam',
    currency: 'TZS',
    nhifIntegration: true
  });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    triggerToast('Facility configuration saved successfully.');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Facility Settings & System Configuration</h1>
          <p className="text-xs text-gray-500 font-normal">Hospital metadata, billing rules, integrations, and administrative policies</p>
        </div>

        <button
          onClick={handleSaveProfile}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save settings</span>
        </button>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'profile', label: 'Facility Profile' },
          { id: 'billing', label: 'Tariff & Fee Schedule' },
          { id: 'security', label: 'Security & Access' },
          { id: 'backup', label: 'Database Backup' }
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

      {/* TAB 1: FACILITY PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-2xl p-5 max-w-3xl space-y-4 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Hospital Institutional Details</h2>
            <p className="text-xs text-gray-400 font-normal">Details printed on official invoices, lab reports, and prescriptions</p>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Facility Name</label>
                <input
                  type="text"
                  value={facility.name}
                  onChange={(e) => setFacility({ ...facility, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">MOH Facility Code</label>
                <input
                  type="text"
                  value={facility.code}
                  onChange={(e) => setFacility({ ...facility, code: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Telephone</label>
                <input
                  type="text"
                  value={facility.phone}
                  onChange={(e) => setFacility({ ...facility, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  value={facility.email}
                  onChange={(e) => setFacility({ ...facility, email: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Physical Address</label>
              <input
                type="text"
                value={facility.address}
                onChange={(e) => setFacility({ ...facility, address: e.target.value })}
                className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs font-normal"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: BILLING & TARIFF */}
      {activeTab === 'billing' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs max-w-2xl">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Hospital Fee Schedule & Currency</h2>
            <p className="text-xs text-gray-400 font-normal">Standard cash consultation rates and NHIF capitation bindings</p>
          </div>

          <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
            <div className="flex justify-between items-center text-gray-800">
              <span>General OPD Clinician Consultation</span>
              <span className="font-mono font-medium">TZS 10,000.00</span>
            </div>
            <div className="flex justify-between items-center text-gray-800">
              <span>Specialist Physician Consultation</span>
              <span className="font-mono font-medium">TZS 30,000.00</span>
            </div>
            <div className="flex justify-between items-center text-gray-800">
              <span>General Inpatient Daily Bed Charge</span>
              <span className="font-mono font-medium">TZS 20,000.00 / day</span>
            </div>
          </div>

          <button
            onClick={() => triggerToast("Fee schedule updated.")}
            className="px-4 py-2 bg-[#2a52be] text-white text-xs rounded-xl font-normal"
          >
            Update Fee Schedule
          </button>
        </div>
      )}

      {/* TAB 3: SECURITY */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs max-w-2xl">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Security & Authentication Settings</h2>
            <p className="text-xs text-gray-400 font-normal">Password complexity rules, session timeout, and RBAC lockouts</p>
          </div>

          <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2 text-gray-700">
            <div>Session Idle Timeout: <strong>30 minutes</strong></div>
            <div>Two-Factor Authentication: <strong>Optional for Medical Staff, Mandatory for IT Admin</strong></div>
            <div>Role-Based Access Control (RBAC): <span className="text-emerald-700 font-medium">Strict Enforced</span></div>
          </div>
        </div>
      )}

      {/* TAB 4: BACKUP */}
      {activeTab === 'backup' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs max-w-2xl">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Database Backup & Disaster Recovery</h2>
            <p className="text-xs text-gray-400 font-normal">Encrypted pg_dump snapshots and off-site cloud storage replication</p>
          </div>

          <div className="p-4 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">Daily Automated Snapshot</div>
              <div className="text-[11px] text-gray-400">Last backup: Today at 03:00 AM (Size: 48.2 MB)</div>
            </div>
            <button
              onClick={() => triggerToast("Database snapshot generated and downloaded.")}
              className="px-3.5 py-1.5 bg-white hover:bg-gray-50 text-gray-800 font-medium rounded-lg shadow-2xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Create snapshot</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
