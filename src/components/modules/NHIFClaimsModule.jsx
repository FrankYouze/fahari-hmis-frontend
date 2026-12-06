import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Send,
  Eye,
  FileSpreadsheet,
  Search,
  Clock,
  ChevronDown,
  X
} from 'lucide-react';

function CustomDropdown({ value, options, onChange, className = '', menuClassName = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className={`${className} flex items-center justify-between gap-2`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="truncate">{selected?.label || value}</span>
        <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-[60] mt-1 min-w-full w-max max-w-64 max-h-60 overflow-y-auto rounded-lg bg-white p-1 shadow-lg ring-1 ring-black/5 ${menuClassName}`}
        >
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === value}
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-xs rounded-md transition ${
                option.value === value
                  ? 'bg-[#eef4ff] text-[#2a52be] font-medium'
                  : 'text-gray-700 hover:bg-[#f0f3f8]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const INITIAL_CLAIMS = [
  {
    id: 'CLM-001',
    patient: 'AMINA SALUM SAID',
    cardNo: '101102077629',
    authNo: '850122007753',
    folio: 'White Folio (OPD)',
    amount: 48000,
    date: '2026-11-28',
    status: 'Pending Submission',
    items: 'Consultation, Full Blood Picture, Amoxicillin-Clavulanate'
  },
  {
    id: 'CLM-002',
    patient: 'REHEMA JOHN SHAYO',
    cardNo: '101108849201',
    authNo: '250122011020',
    folio: 'Green Folio (IPD)',
    amount: 185000,
    date: '2026-11-27',
    status: 'Submitted & Staged',
    items: 'Ward Admission 3 days, Laboratory Panel, Abdominal Ultrasound'
  },
  {
    id: 'CLM-003',
    patient: 'MWALIMU ALLY BAKARI',
    cardNo: '101104432190',
    authNo: '450122010980',
    folio: 'White Folio (OPD)',
    amount: 32000,
    date: '2026-11-26',
    status: 'Reconciled / Paid',
    items: 'OPD Consultation, Anti-hypertensive Prescription'
  },
  {
    id: 'CLM-004',
    patient: 'FATMA JUMA SELEMANI',
    cardNo: '101109923812',
    authNo: '990122044812',
    folio: 'Orange Folio (Surgery)',
    amount: 320000,
    date: '2026-11-25',
    status: 'Pending Submission',
    items: 'Minor Theatre Procedure, Anaesthesia, Surgical Consumables'
  }
];

export default function NHIFClaimsModule({
  onOpenPatientFile,
  showToast
}) {
  const [claims, setClaims] = useState(INITIAL_CLAIMS);
  const [activeTab, setActiveTab] = useState('pending'); // all, pending, submitted, reconciled
  const [folioFilter, setFolioFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for selected claim folio
  const [activeClaim, setActiveClaim] = useState(null);

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = claims.length;
    const pending = claims.filter((c) => c.status.includes('Pending')).length;
    const submitted = claims.filter((c) => c.status.includes('Submitted')).length;
    const reconciled = claims.filter((c) => c.status.includes('Reconciled')).length;
    return { total, pending, submitted, reconciled };
  }, [claims]);

  const filteredClaims = useMemo(() => {
    return claims.filter((c) => {
      if (activeTab === 'pending' && !c.status.includes('Pending')) return false;
      if (activeTab === 'submitted' && !c.status.includes('Submitted')) return false;
      if (activeTab === 'reconciled' && !c.status.includes('Reconciled')) return false;
      if (folioFilter !== 'ALL' && c.folio !== folioFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          c.patient.toLowerCase().includes(q) ||
          c.cardNo.includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.folio.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [claims, activeTab, folioFilter, searchQuery]);

  const handleSubmitClaim = (claimId) => {
    setClaims((prev) =>
      prev.map((c) => (c.id === claimId ? { ...c, status: 'Submitted & Staged' } : c))
    );
    if (activeClaim?.id === claimId) {
      setActiveClaim({ ...activeClaim, status: 'Submitted & Staged' });
    }
    triggerToast(`Electronic claim ${claimId} submitted to NHIF Gateway API.`);
  };

  const handleMarkReconciled = (claimId) => {
    setClaims((prev) =>
      prev.map((c) => (c.id === claimId ? { ...c, status: 'Reconciled / Paid' } : c))
    );
    if (activeClaim?.id === claimId) {
      setActiveClaim({ ...activeClaim, status: 'Reconciled / Paid' });
    }
    triggerToast(`Claim ${claimId} marked as reconciled and paid.`);
  };

  const handleBatchSubmit = () => {
    setClaims((prev) =>
      prev.map((c) => (c.status.includes('Pending') ? { ...c, status: 'Submitted & Staged' } : c))
    );
    triggerToast('All pending NHIF claims submitted in electronic batch.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            NHIF Claims &amp; Pre-Authorization
          </h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Electronic folio submission, tariff code matching, and portal reconciliation
          </p>
        </div>

        <button
          type="button"
          onClick={handleBatchSubmit}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Submit batch to NHIF</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total folios</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">OPD, IPD, and Surgical</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pending submission</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.pending}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Ready for electronic batch</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Send className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Submitted to portal</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.submitted}</div>
            <div className="text-[11px] text-[#2a52be] font-normal mt-1">Awaiting NHIF verification</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Reconciled &amp; paid</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.reconciled}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Cleared in ledger</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'pending', label: `Pending Submission (${kpis.pending})` },
          { id: 'submitted', label: `Submitted to Portal (${kpis.submitted})` },
          { id: 'reconciled', label: `Reconciled Ledgers (${kpis.reconciled})` },
          { id: 'all', label: `All Claims (${kpis.total})` }
        ].map((tab) => (
          <button
            type="button"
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

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search patient, card no, claim ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
            />
          </div>

          <CustomDropdown
            value={folioFilter}
            onChange={setFolioFilter}
            options={[
              { value: 'ALL', label: 'All Folio Types' },
              { value: 'White Folio (OPD)', label: 'White Folio (OPD)' },
              { value: 'Green Folio (IPD)', label: 'Green Folio (IPD)' },
              { value: 'Orange Folio (Surgery)', label: 'Orange Folio (Surgery)' }
            ]}
            className="w-48 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
          />
        </div>

        <span className="text-xs text-gray-500">Click any claim row to inspect folio details and submit</span>
      </div>

      {/* Claims Table (Staff Accounts reference style) */}
      <div className="bg-white rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-md">
          <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
            <tr>
              <th className="py-2.5 px-3">Claim ID</th>
              <th className="py-2.5 px-3">Folio Type</th>
              <th className="py-2.5 px-3">Patient Name</th>
              <th className="py-2.5 px-3">NHIF Card No</th>
              <th className="py-2.5 px-3">Services Included</th>
              <th className="py-2.5 px-3">Amount (TZS)</th>
              <th className="py-2.5 px-3 text-center">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredClaims.map((c) => (
              <tr
                key={c.id}
                onClick={() => setActiveClaim(c)}
                className="hover:bg-[#f8fafd] transition cursor-pointer"
              >
                <td className="py-2.5 px-3 font-mono font-medium text-gray-900">{c.id}</td>
                <td className="py-2.5 px-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                    {c.folio}
                  </span>
                </td>
                <td className="py-2.5 px-3 font-medium text-gray-900">{c.patient}</td>
                <td className="py-2.5 px-3 font-mono text-gray-600">{c.cardNo}</td>
                <td className="py-2.5 px-3 text-gray-700 truncate max-w-xs">{c.items}</td>
                <td className="py-2.5 px-3 font-mono font-medium text-gray-900">
                  {c.amount.toLocaleString()}
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      c.status.includes('Reconciled')
                        ? 'bg-emerald-50 text-emerald-700'
                        : c.status.includes('Submitted')
                          ? 'bg-[#eef4ff] text-[#2a52be]'
                          : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveClaim(c);
                    }}
                    className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                  >
                    Folio detail
                  </button>
                </td>
              </tr>
            ))}
            {filteredClaims.length === 0 && (
              <tr>
                <td colSpan={8} className="py-10 text-center text-gray-400">
                  No matching NHIF claims found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* POPUP MODAL: NHIF FOLIO DETAIL & ACTIONS */}
      {activeClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activeClaim.patient}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Claim Folio {activeClaim.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activeClaim.status.includes('Reconciled')
                      ? 'bg-emerald-50 text-emerald-700'
                      : activeClaim.status.includes('Submitted')
                        ? 'bg-[#eef4ff] text-[#2a52be]'
                        : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {activeClaim.status}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveClaim(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">NHIF Card No</div>
                <div className="font-mono font-medium text-gray-900 mt-0.5">{activeClaim.cardNo}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Authorization No</div>
                <div className="font-mono text-gray-800 mt-0.5">{activeClaim.authNo}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Folio Type</div>
                <div className="text-gray-800 mt-0.5">{activeClaim.folio}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Claim Amount</div>
                <div className="font-mono font-semibold text-gray-900 mt-0.5">
                  TZS {activeClaim.amount.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#f0f3f8] rounded-xl text-xs space-y-1">
              <div className="text-[10px] text-gray-500 uppercase">Services &amp; Items Included</div>
              <div className="text-gray-800 font-medium">{activeClaim.items}</div>
              <div className="text-[11px] text-gray-500 pt-1">Service Date: {activeClaim.date}</div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs">
              <div>
                {onOpenPatientFile && (
                  <button
                    type="button"
                    onClick={() => onOpenPatientFile({ full_name: activeClaim.patient })}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Patient file</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {activeClaim.status.includes('Pending') && (
                  <button
                    type="button"
                    onClick={() => handleSubmitClaim(activeClaim.id)}
                    className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl transition flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit to NHIF Gateway</span>
                  </button>
                )}
                {activeClaim.status.includes('Submitted') && (
                  <button
                    type="button"
                    onClick={() => handleMarkReconciled(activeClaim.id)}
                    className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark as Reconciled</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
