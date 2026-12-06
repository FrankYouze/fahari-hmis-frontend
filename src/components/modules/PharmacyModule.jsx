import React, { useState, useMemo } from 'react';
import {
  Pill,
  CheckCircle2,
  Eye,
  FileCheck,
  Send,
  Bed,
  Search,
  ChevronDown,
  X,
  Clock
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

const INITIAL_PHARMACY_PATIENTS = [
  {
    id: 'P001',
    mrn: '10 05 21',
    visit_id: 'V-881',
    full_name: 'CLAUDIA KAMILI KOMBE',
    age: '32 Years',
    gender: 'Female',
    payer_type: 'UNINSURED',
    clinician: 'Dr. Betty Mushi',
    status: 'Payment Verified',
    total: 92000,
    items: [
      { id: 1, name: 'Artemether-Lumefantrine 20/120mg Tabs', qty: 24, unit_price: 1500, amount: 36000 },
      { id: 2, name: 'Paracetamol 500mg Film-Coated Tabs', qty: 30, unit_price: 200, amount: 6000 },
      { id: 3, name: 'Amoxicillin 500mg Caps', qty: 20, unit_price: 2500, amount: 50000 }
    ]
  },
  {
    id: 'P002',
    mrn: '24 05 21',
    visit_id: 'V-882',
    full_name: 'AMINA SALUM SAID',
    age: '28 Years',
    gender: 'Female',
    payer_type: 'NHIF',
    clinician: 'Dr. Stanslaus Nsemiwe',
    status: 'NHIF Approved',
    total: 5000,
    items: [
      { id: 1, name: 'Folic Acid 5mg Tabs', qty: 30, unit_price: 100, amount: 3000 },
      { id: 2, name: 'Ferrous Sulphate 200mg Tabs', qty: 20, unit_price: 100, amount: 2000 }
    ]
  },
  {
    id: 'P004',
    mrn: '41 05 21',
    visit_id: 'V-884',
    full_name: 'JOHN MICHAEL MWANGI',
    age: '55 Years',
    gender: 'Male',
    payer_type: 'STRATERGY',
    clinician: 'Dr. Betty Mushi',
    status: 'Pre-Authorized',
    total: 42000,
    items: [
      { id: 1, name: 'Amlodipine 10mg Tabs', qty: 30, unit_price: 800, amount: 24000 },
      { id: 2, name: 'Metformin 500mg Tabs', qty: 60, unit_price: 300, amount: 18000 }
    ]
  }
];

const INITIAL_WARD_HANDOVERS = [
  { id: 'WH-01', ward: 'Medical Ward General', nurse: 'Sr. Nengepeta Mtawa', drug: 'Quinine IV Infusion (300mg/ml)', qty: '4 ampoules', status: 'Pending Handover' },
  { id: 'WH-02', ward: 'Surgical Ward Private', nurse: 'Sr. Frank Mkude', drug: 'Normal Saline 0.9% 500ml', qty: '2 bags', status: 'Pending Handover' }
];

export default function PharmacyModule({
  patients = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('outpatient'); // outpatient, ward_dispense, invoice_verification
  const [pharmacyPatients, setPharmacyPatients] = useState(
    patients.length > 0 ? patients : INITIAL_PHARMACY_PATIENTS
  );
  const [wardHandovers, setWardHandovers] = useState(INITIAL_WARD_HANDOVERS);

  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [payerFilter, setPayerFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for patient prescription dispensing
  const [activePatient, setActivePatient] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = pharmacyPatients.length;
    const dispensed = pharmacyPatients.filter((p) => p.status === 'Dispensed').length;
    const pending = total - dispensed;
    const wardPending = wardHandovers.filter((w) => w.status !== 'Handed Over').length;
    return { total, pending, dispensed, wardPending };
  }, [pharmacyPatients, wardHandovers]);

  const filteredPatients = useMemo(() => {
    return pharmacyPatients.filter((p) => {
      if (statusFilter === 'Pending' && p.status === 'Dispensed') return false;
      if (statusFilter === 'Dispensed' && p.status !== 'Dispensed') return false;
      if (payerFilter !== 'ALL' && p.payer_type !== payerFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.full_name.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [pharmacyPatients, statusFilter, payerFilter, searchQuery]);

  const openPatientModal = (patient) => {
    setActivePatient(patient);
    const initialChecked = {};
    (patient.items || INITIAL_PHARMACY_PATIENTS[0].items).forEach((item) => {
      initialChecked[item.id] = true;
    });
    setCheckedItems(initialChecked);
  };

  const handleDispense = () => {
    if (!activePatient) return;
    const updated = { ...activePatient, status: 'Dispensed' };
    setPharmacyPatients((prev) => prev.map((p) => (p.id === activePatient.id ? updated : p)));
    setActivePatient(updated);
    triggerToast(`Prescription dispensed to ${activePatient.full_name}. Inventory stock updated.`);
  };

  const handleWardHandover = (handoverId) => {
    setWardHandovers((prev) =>
      prev.map((w) => (w.id === handoverId ? { ...w, status: 'Handed Over' } : w))
    );
    triggerToast('Ward medication handover recorded and signed.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Pharmacy Dispensary &amp; Stock Control
          </h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Outpatient prescription dispensing, ward stock issues, and invoice clearance
          </p>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Pill className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pending prescriptions</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.pending}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Cleared for dispensing</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Dispensed today</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.dispensed}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Stock deducted</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Bed className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Ward handovers</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.wardPending}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Inpatient nurse requests</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <FileCheck className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total orders</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Cash, NHIF, and schemes</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'outpatient', label: `Outpatient Dispensing (${pharmacyPatients.length})`, icon: Pill },
          { id: 'ward_dispense', label: `Dispense to Ward Nurse (${wardHandovers.length})`, icon: Bed },
          { id: 'invoice_verification', label: 'Invoice Verification', icon: FileCheck }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`main-tab-item ${
                isActive ? 'main-tab-item-active' : 'main-tab-item-inactive'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OUTPATIENT DISPENSING */}
      {activeTab === 'outpatient' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="tab-container">
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'Pending', label: 'Pending' },
                  { id: 'Dispensed', label: 'Dispensed' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setStatusFilter(opt.id)}
                    className={statusFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search patient, MRN, order ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
                />
              </div>

              <CustomDropdown
                value={payerFilter}
                onChange={setPayerFilter}
                options={[
                  { value: 'ALL', label: 'All Payers' },
                  { value: 'UNINSURED', label: 'Uninsured' },
                  { value: 'NHIF', label: 'NHIF' },
                  { value: 'STRATERGY', label: 'Strategy' }
                ]}
                className="w-40 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <span className="text-xs text-gray-500">Click any patient row to review items and dispense</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Order ID</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Payer</th>
                  <th className="py-2.5 px-3">Items</th>
                  <th className="py-2.5 px-3">Total (TZS)</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPatients.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => openPatientModal(p)}
                    className="hover:bg-[#f8fafd] transition cursor-pointer"
                  >
                    <td className="py-2.5 px-3 font-mono text-gray-700">{p.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{p.mrn}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                        {p.payer_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{(p.items || []).length} items</td>
                    <td className="py-2.5 px-3 font-mono text-gray-800">{p.total?.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          p.status === 'Dispensed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-[#eef4ff] text-[#2a52be]'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openPatientModal(p);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        {p.status === 'Dispensed' ? 'View' : 'Dispense'}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      No matching prescription orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: WARD NURSE HANDOVER */}
      {activeTab === 'ward_dispense' && (
        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-md">
            <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
              <tr>
                <th className="py-2.5 px-3">Request ID</th>
                <th className="py-2.5 px-3">Ward</th>
                <th className="py-2.5 px-3">Incharge Nurse</th>
                <th className="py-2.5 px-3">Medication / Fluid</th>
                <th className="py-2.5 px-3">Quantity</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {wardHandovers.map((w) => (
                <tr key={w.id} className="hover:bg-[#f8fafd] transition">
                  <td className="py-2.5 px-3 font-mono text-gray-700">{w.id}</td>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{w.ward}</td>
                  <td className="py-2.5 px-3 text-gray-700">{w.nurse}</td>
                  <td className="py-2.5 px-3 text-gray-800">{w.drug}</td>
                  <td className="py-2.5 px-3 font-mono text-gray-700">{w.qty}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                        w.status === 'Handed Over'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {w.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleWardHandover(w.id)}
                      disabled={w.status === 'Handed Over'}
                      className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white disabled:opacity-50 text-gray-700 text-[11px] font-normal rounded-lg transition"
                    >
                      {w.status === 'Handed Over' ? 'Completed' : 'Confirm handover'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: INVOICE VERIFICATION */}
      {activeTab === 'invoice_verification' && (
        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-md">
            <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
              <tr>
                <th className="py-2.5 px-3">Order ID</th>
                <th className="py-2.5 px-3">Patient Name</th>
                <th className="py-2.5 px-3">Payer</th>
                <th className="py-2.5 px-3">Line Items</th>
                <th className="py-2.5 px-3">Total (TZS)</th>
                <th className="py-2.5 px-3 text-center">Audit Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pharmacyPatients.map((p) => (
                <tr key={p.id} className="hover:bg-[#f8fafd] transition">
                  <td className="py-2.5 px-3 font-mono text-gray-700">{p.id}</td>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                  <td className="py-2.5 px-3 text-gray-700">{p.payer_type}</td>
                  <td className="py-2.5 px-3 text-gray-700">{(p.items || []).length} items</td>
                  <td className="py-2.5 px-3 font-mono text-gray-900">{p.total?.toLocaleString()}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-emerald-50 text-emerald-700">
                      Audit verified
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => triggerToast(`Invoice verified and cleared for ${p.full_name}.`)}
                      className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                    >
                      Verify &amp; confirm
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* POPUP MODAL: PRESCRIPTION DISPENSING DETAILS & ACTIONS */}
      {activePatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activePatient.full_name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Prescription Order {activePatient.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activePatient.status === 'Dispensed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-[#eef4ff] text-[#2a52be]'
                  }`}
                >
                  {activePatient.status}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePatient(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean 4-column Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                <div className="font-mono text-gray-900 mt-0.5">{activePatient.mrn}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Payer Category</div>
                <div className="font-medium text-gray-900 mt-0.5">{activePatient.payer_type}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Clearance</div>
                <div className="font-medium text-emerald-700 mt-0.5">Receipt Verified</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Invoice Total</div>
                <div className="font-mono font-semibold text-gray-900 mt-0.5">
                  TZS {activePatient.total?.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Prescription Items Table */}
            <div className="bg-white rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-md">
                <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                  <tr>
                    <th className="py-2.5 px-3">Medicine / Drug Description</th>
                    <th className="py-2.5 px-3">Quantity</th>
                    <th className="py-2.5 px-3">Unit Price</th>
                    <th className="py-2.5 px-3">Amount</th>
                    <th className="py-2.5 px-3 text-center">Confirm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {(activePatient.items || INITIAL_PHARMACY_PATIENTS[0].items).map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-3 font-medium text-gray-900">{item.name}</td>
                      <td className="py-2.5 px-3">{item.qty}</td>
                      <td className="py-2.5 px-3 font-mono">{item.unit_price.toLocaleString()}</td>
                      <td className="py-2.5 px-3 font-mono">{item.amount.toLocaleString()}</td>
                      <td className="py-2.5 px-3 text-center">
                        <input
                          type="checkbox"
                          checked={!!checkedItems[item.id]}
                          onChange={(e) =>
                            setCheckedItems({ ...checkedItems, [item.id]: e.target.checked })
                          }
                          className="rounded text-[#2a52be]"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Actions Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs">
              <div className="flex items-center gap-2">
                {onOpenPatientFile && (
                  <button
                    type="button"
                    onClick={() => onOpenPatientFile(activePatient)}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview file</span>
                  </button>
                )}
                {onAssignForward && (
                  <button
                    type="button"
                    onClick={() => onAssignForward(activePatient)}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Forward</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleDispense}
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Dispense drugs &amp; finalize</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
