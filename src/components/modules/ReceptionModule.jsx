import React, { useState, useMemo } from 'react';
import {
  UserPlus,
  Users,
  GitMerge,
  Building2,
  Search,
  Send,
  Eye,
  Clock,
  Activity,
  ShieldCheck,
  ChevronDown,
  X,
  Plus
} from 'lucide-react';
import PatientRegistrationForm from '../layout/PatientRegistrationForm';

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

const INITIAL_PATIENTS = [
  { id: 'P001', mrn: '10 05 21', visit_id: 'V-881', full_name: 'CLAUDIA KAMILI KOMBE', age: '32 Years', gender: 'Female', payer_type: 'UNINSURED', insurance_name: 'None', assigned_to: 'Sr. Nengepeta Mtawa', current_dept: 'NURSE_OPD', status: 'Waiting Vitals', priority: 'Normal', reg_date: '2026-11-28', phone: '0755297783' },
  { id: 'P002', mrn: '24 05 21', visit_id: 'V-882', full_name: 'AMINA SALUM SAID', age: '28 Years', gender: 'Female', payer_type: 'NHIF', insurance_name: 'NHIF', assigned_to: 'Dr. Stanslaus Nsemiwe', current_dept: 'DOCTOR_OPD', status: 'In Consultation', priority: 'Normal', reg_date: '2026-11-28', phone: '0712345678' },
  { id: 'P003', mrn: '37 05 21', visit_id: 'V-883', full_name: 'RASHID BAKARI OMARI', age: '45 Years', gender: 'Male', payer_type: 'UNINSURED', insurance_name: 'None', assigned_to: 'Ngosha Jamali', current_dept: 'LABORATORY', status: 'At Lab', priority: 'Urgent', reg_date: '2026-11-28', phone: '0768998877' },
  { id: 'P004', mrn: '41 05 21', visit_id: 'V-884', full_name: 'JOHN MICHAEL MWANGI', age: '55 Years', gender: 'Male', payer_type: 'STRATERGY', insurance_name: 'Strategis', assigned_to: 'Kamongo Kamongo', current_dept: 'PHARMACY', status: 'Collecting Drugs', priority: 'Normal', reg_date: '2026-11-28', phone: '0754112233' },
  { id: 'P005', mrn: '55 05 21', visit_id: 'V-885', full_name: 'MENDY OBLAK KAHN', age: '19 Years', gender: 'Female', payer_type: 'UNINSURED', insurance_name: 'None', assigned_to: 'Yekonia Mkude', current_dept: 'RADIOLOGY', status: 'Imaging', priority: 'Normal', reg_date: '2026-11-28', phone: '0789223344' },
  { id: 'P006', mrn: '62 05 21', visit_id: 'V-886', full_name: 'REHEMA JOHN SHAYO', age: '38 Years', gender: 'Female', payer_type: 'NHIF', insurance_name: 'NHIF', assigned_to: 'Sr. Nengepeta Mtawa', current_dept: 'NURSE_OPD', status: 'Waiting Vitals', priority: 'Normal', reg_date: '2026-11-28', phone: '0712998800' }
];

const INITIAL_CREDITORS = [
  { id: 'C001', company_number: 'CRD-2021-001', name: 'Strategis Insurance Tanzania', phone: '022-2600621', address: 'Dar es Salaam', reg_date: '2021-01-15', status: 'Active' },
  { id: 'C002', company_number: 'CRD-2021-002', name: 'Jubilee Insurance Tanzania', phone: '022-2127400', address: 'Msimbazi, Dar es Salaam', reg_date: '2021-02-20', status: 'Active' },
  { id: 'C003', company_number: 'CRD-2021-003', name: 'AAR Healthcare Tanzania', phone: '022-2769900', address: 'Upanga, Dar es Salaam', reg_date: '2021-03-10', status: 'Active' },
  { id: 'C004', company_number: 'CRD-2021-004', name: 'TIB Bank Staff Scheme', phone: '022-2111300', address: 'City Centre, Dar es Salaam', reg_date: '2021-04-05', status: 'Active' }
];

export default function ReceptionModule({
  patients = [],
  creditors = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('movement'); // movement, register, merge, creditors
  const [movementFilter, setMovementFilter] = useState('all'); // all, waiting, completed
  const [payerFilter, setPayerFilter] = useState('ALL');
  const [patientList, setPatientList] = useState(patients.length > 0 ? patients : INITIAL_PATIENTS);
  const [creditorList, setCreditorList] = useState(creditors.length > 0 ? creditors : INITIAL_CREDITORS);
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for patient intake details
  const [activePatient, setActivePatient] = useState(null);

  // Popup Modal for patient registration
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // Add Corporate Scheme Modal
  const [showSchemeModal, setShowSchemeModal] = useState(false);
  const [newScheme, setNewScheme] = useState({ name: '', phone: '', address: '' });

  // Merge state
  const [primaryId, setPrimaryId] = useState('');
  const [duplicateId, setDuplicateId] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  // Overview Stats for Intake Dashboard
  const kpis = useMemo(() => {
    const total = patientList.length;
    const waiting = patientList.filter((p) => p.status.includes('Waiting')).length;
    const inClinic = total - waiting;
    const insured = patientList.filter((p) => p.payer_type !== 'UNINSURED').length;
    return { total, waiting, inClinic, insured };
  }, [patientList]);

  const handleRegisterSubmit = (form) => {
    const fullName = [form.firstName, form.middleName, form.lastName].filter(Boolean).join(' ').toUpperCase();
    const payer = form.insuranceProvider || 'UNINSURED';
    const newPt = {
      id: Date.now().toString(),
      mrn: `${Math.floor(Math.random() * 80 + 10)} 05 21`,
      visit_id: `V-${Math.floor(Math.random() * 500 + 400)}`,
      full_name: fullName,
      age: form.dob ? `DOB ${form.dob}` : '29 Years',
      gender: form.gender,
      phone: form.phone || '07XXXXXXXX',
      payer_type: payer,
      insurance_name: payer,
      assigned_to: 'Sr. Nengepeta Mtawa',
      current_dept: 'NURSE_OPD',
      status: 'Waiting Vitals',
      priority: 'Normal',
      reg_date: new Date().toISOString().split('T')[0]
    };
    setPatientList([newPt, ...patientList]);
    triggerToast(`Patient ${newPt.full_name} registered with MRN ${newPt.mrn}`);
    setShowRegisterModal(false);
    setActiveTab('movement');
  };

  const handleMergeSubmit = (e) => {
    e.preventDefault();
    if (!primaryId || !duplicateId || primaryId === duplicateId) {
      triggerToast('Please select two distinct patient records to merge.');
      return;
    }
    setPatientList(patientList.filter((p) => p.id !== duplicateId));
    triggerToast('Patient records merged successfully into primary MRN.');
    setPrimaryId('');
    setDuplicateId('');
  };

  const handleAddScheme = (e) => {
    e.preventDefault();
    if (!newScheme.name.trim()) return;
    const nextNum = String(creditorList.length + 1).padStart(3, '0');
    const created = {
      id: `C${nextNum}`,
      company_number: `CRD-2026-${nextNum}`,
      name: newScheme.name.trim(),
      phone: newScheme.phone.trim() || '022-2110000',
      address: newScheme.address.trim() || 'Dar es Salaam',
      reg_date: new Date().toISOString().slice(0, 10),
      status: 'Active'
    };
    setCreditorList([created, ...creditorList]);
    setShowSchemeModal(false);
    setNewScheme({ name: '', phone: '', address: '' });
    triggerToast(`Corporate scheme "${created.name}" added.`);
  };

  const filteredPatients = useMemo(() => {
    return patientList.filter((p) => {
      if (payerFilter !== 'ALL' && p.payer_type !== payerFilter) return false;
      if (movementFilter === 'waiting' && !p.status.includes('Waiting')) return false;
      if (movementFilter === 'completed' && p.status.includes('Waiting')) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.full_name.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          (p.phone && p.phone.includes(q)) ||
          p.visit_id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [patientList, payerFilter, movementFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Reception &amp; Patient Movement
          </h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Patient intake overview, queue routing, master records, and corporate schemes
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRegisterModal(true)}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-medium rounded-xl flex items-center gap-1.5 transition self-start sm:self-auto"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Register new patient</span>
        </button>
      </div>

      {/* Quick Hospital Intake Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total intakes today</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Active hospital visits</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Waiting triage</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.waiting}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">At Nurse OPD intake</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">In clinics &amp; diagnostics</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.inClinic}</div>
            <div className="text-[11px] text-[#2a52be] font-normal mt-1">Doctor, Lab, Imaging, Pharmacy</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Insured &amp; NHIF</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.insured}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Verified scheme visits</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'movement', label: `Patient Queue (${patientList.length})`, icon: Users },
          { id: 'merge', label: 'Merge Records', icon: GitMerge },
          { id: 'creditors', label: `Corporate Schemes (${creditorList.length})`, icon: Building2 }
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

      {/* SUBTAB 1: PATIENT MOVEMENT & QUEUE */}
      {activeTab === 'movement' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="tab-container">
                {[
                  { id: 'all', label: `All patients (${patientList.length})` },
                  { id: 'waiting', label: 'Waiting triage' },
                  { id: 'completed', label: 'In clinic / Diagnostics' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setMovementFilter(opt.id)}
                    className={movementFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search name, MRN, phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-56 sm:w-64"
                />
              </div>

              <CustomDropdown
                value={payerFilter}
                onChange={setPayerFilter}
                options={[
                  { value: 'ALL', label: 'All Payers' },
                  { value: 'UNINSURED', label: 'Uninsured' },
                  { value: 'NHIF', label: 'NHIF' },
                  { value: 'STRATERGY', label: 'Strategis' }
                ]}
                className="w-40 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <span className="text-xs text-gray-500">Click any patient row to view details and route desk</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">Age</th>
                  <th className="py-2.5 px-3">Gender</th>
                  <th className="py-2.5 px-3">Payer</th>
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3">Assigned Staff</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPatients.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setActivePatient(p)}
                    className="hover:bg-[#f8fafd] transition cursor-pointer"
                  >
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{p.mrn}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                    <td className="py-2.5 px-3 text-gray-700">{p.age}</td>
                    <td className="py-2.5 px-3 text-gray-700">{p.gender}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          p.payer_type === 'NHIF'
                            ? 'bg-emerald-50 text-emerald-700'
                            : p.payer_type === 'STRATERGY'
                              ? 'bg-[#eef4ff] text-[#2a52be]'
                              : 'bg-[#f0f3f8] text-gray-700'
                        }`}
                      >
                        {p.payer_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{p.current_dept}</td>
                    <td className="py-2.5 px-3 text-gray-600">{p.assigned_to}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="text-[10px] font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePatient(p);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-gray-400">
                      No matching patient visits found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* POPUP MODAL: REGISTER NEW PATIENT */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-5xl overflow-hidden flex flex-col">
            <div className="p-5 bg-[#f0f3f8] flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-sm font-semibold text-gray-900">Register New Patient</h2>
                <p className="text-xs text-gray-500 font-normal mt-0.5">
                  Generate comprehensive patient file and issue outpatient visit
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRegisterModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 bg-white rounded-lg transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              <PatientRegistrationForm
                submitLabel="Save & Start Visit"
                onSubmit={handleRegisterSubmit}
                onCancel={() => setShowRegisterModal(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: MERGE RECORDS */}
      {activeTab === 'merge' && (
        <div className="bg-white rounded-2xl p-6 w-full space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Merge Duplicate Records</h2>
            <p className="text-xs text-gray-500 font-normal mt-0.5">
              Consolidate clinical encounters into primary file
            </p>
          </div>

          <form onSubmit={handleMergeSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                  Primary Patient (Keep) *
                </label>
                <select
                  value={primaryId}
                  onChange={(e) => setPrimaryId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  required
                >
                  <option value="">-- Select Master File --</option>
                  {patientList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.full_name} ({p.mrn})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                  Duplicate Patient (Merge into Primary) *
                </label>
                <select
                  value={duplicateId}
                  onChange={(e) => setDuplicateId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  required
                >
                  <option value="">-- Select Duplicate --</option>
                  {patientList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.full_name} ({p.mrn})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-5 py-2 text-xs text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition font-normal"
              >
                Merge into primary file
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SUBTAB 4: CREDITORS */}
      {activeTab === 'creditors' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Creditor Companies &amp; Corporate Schemes
              </h2>
              <p className="text-xs text-gray-500 font-normal mt-0.5">
                Pre-approved institutional billing accounts
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowSchemeModal(true)}
              className="px-3.5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs font-normal flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add scheme</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Company Code</th>
                  <th className="py-2.5 px-3">Name</th>
                  <th className="py-2.5 px-3">Contact</th>
                  <th className="py-2.5 px-3">Address</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {creditorList.map((c) => (
                  <tr key={c.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-mono text-gray-800">{c.company_number}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{c.name}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-600">{c.phone}</td>
                    <td className="py-2.5 px-3 text-gray-600">{c.address}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-50 text-emerald-700 font-normal">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* POPUP MODAL: PATIENT INTAKE DETAILS & ACTIONS */}
      {activePatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activePatient.full_name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Visit {activePatient.visit_id}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePatient(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                <div className="font-mono text-gray-900 mt-0.5">{activePatient.mrn}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Age &amp; Gender</div>
                <div className="text-gray-800 mt-0.5">
                  {activePatient.age} / {activePatient.gender}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Phone</div>
                <div className="font-mono text-gray-800 mt-0.5">{activePatient.phone}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Payer Scheme</div>
                <div className="font-medium text-gray-900 mt-0.5">{activePatient.payer_type}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Department</div>
                <div className="text-gray-800 mt-0.5">{activePatient.current_dept}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Assigned Staff</div>
                <div className="text-gray-800 mt-0.5">{activePatient.assigned_to}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Priority</div>
                <div className="text-gray-800 mt-0.5">{activePatient.priority}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Status</div>
                <div className="font-medium text-[#2a52be] mt-0.5">{activePatient.status}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs">
              <button
                type="button"
                onClick={() => {
                  if (onOpenPatientFile) onOpenPatientFile(activePatient);
                  setActivePatient(null);
                }}
                className="px-4 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Open Patient File</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onAssignForward) onAssignForward(activePatient);
                  setActivePatient(null);
                }}
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Forward / Route Desk</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD CORPORATE SCHEME */}
      {showSchemeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Add Corporate Scheme</h2>
              <button
                type="button"
                onClick={() => setShowSchemeModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddScheme} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Company / Scheme Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Britam Insurance Tanzania"
                  value={newScheme.name}
                  onChange={(e) => setNewScheme({ ...newScheme, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Contact Phone</label>
                <input
                  type="text"
                  placeholder="022-2110000"
                  value={newScheme.phone}
                  onChange={(e) => setNewScheme({ ...newScheme, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Address</label>
                <input
                  type="text"
                  placeholder="Dar es Salaam"
                  value={newScheme.address}
                  onChange={(e) => setNewScheme({ ...newScheme, address: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSchemeModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Save scheme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
