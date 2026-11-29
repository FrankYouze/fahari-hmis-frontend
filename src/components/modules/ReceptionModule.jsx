import React, { useState } from 'react';
import {
  UserPlus,
  Users,
  GitMerge,
  Building2,
  Search,
  Send,
  Eye,
  CheckCircle2,
  Calendar,
  Phone,
  Plus
} from 'lucide-react';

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
  const [patientList, setPatientList] = useState(patients.length > 0 ? patients : INITIAL_PATIENTS);
  const [creditorList, setCreditorList] = useState(creditors.length > 0 ? creditors : INITIAL_CREDITORS);
  const [searchQuery, setSearchQuery] = useState('');

  // Register Form
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    phone: '',
    dob: '1995-04-12',
    gender: 'Female',
    insurer: 'UNINSURED',
    insuranceNo: '',
    priority: 'Normal'
  });

  // Merge state
  const [primaryId, setPrimaryId] = useState('');
  const [duplicateId, setDuplicateId] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.surname) return;
    const newPt = {
      id: Date.now().toString(),
      mrn: `${Math.floor(Math.random() * 80 + 10)} 05 21`,
      visit_id: `V-${Math.floor(Math.random() * 500 + 400)}`,
      full_name: `${formData.firstName} ${formData.surname}`.trim().toUpperCase(),
      age: '29 Years',
      gender: formData.gender,
      phone: formData.phone || '07XXXXXXXX',
      payer_type: formData.insurer,
      insurance_name: formData.insurer,
      assigned_to: 'Sr. Nengepeta Mtawa',
      current_dept: 'NURSE_OPD',
      status: 'Waiting Vitals',
      priority: formData.priority,
      reg_date: new Date().toISOString().split('T')[0]
    };
    setPatientList([newPt, ...patientList]);
    triggerToast(`Patient ${newPt.full_name} registered with MRN ${newPt.mrn}`);
    setActiveTab('movement');
    setFormData({
      firstName: '',
      surname: '',
      phone: '',
      dob: '1995-04-12',
      gender: 'Female',
      insurer: 'UNINSURED',
      insuranceNo: '',
      priority: 'Normal'
    });
  };

  const handleMergeSubmit = (e) => {
    e.preventDefault();
    if (!primaryId || !duplicateId) {
      triggerToast('Please select both primary and duplicate records.');
      return;
    }
    if (primaryId === duplicateId) {
      triggerToast('Cannot merge the same patient record.');
      return;
    }
    setPatientList(patientList.filter(p => p.id !== duplicateId));
    triggerToast('Patient records merged successfully into primary MRN.');
    setPrimaryId('');
    setDuplicateId('');
  };

  const filteredPatients = patientList.filter(p => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = p.full_name.toLowerCase().includes(q) || p.mrn.includes(q) || (p.phone && p.phone.includes(q));
    if (!matchesSearch) return false;
    if (movementFilter === 'waiting') return p.status.includes('Waiting');
    if (movementFilter === 'completed') return p.status.includes('Collecting') || p.status.includes('Completed');
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Reception & Patient Movement</h1>
          <p className="text-xs text-gray-500 font-normal">Patient intake, queue management, and electronic master files</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('register')}
            className="px-3.5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-medium rounded-lg flex items-center gap-1.5 transition"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Register new patient</span>
          </button>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="flex items-center justify-between flex-wrap gap-2 bg-white  rounded-2xl">
        <div className="main-tab-rail flex-1">
          {[
            { id: 'movement', label: `Patient Queue (${patientList.length})`, icon: Users },
            { id: 'register', label: 'Registration Form', icon: UserPlus },
            { id: 'merge', label: 'Merge Records', icon: GitMerge },
            { id: 'creditors', label: `Corporate Schemes (${creditorList.length})`, icon: Building2 }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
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

        {/* Search */}
        <div className="relative pr-1">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Filter by name, MRN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-[#f0f3f8] text-gray-700 placeholder-gray-400 rounded-lg border-0 outline-none"
          />
        </div>
      </div>

      {/* SUBTAB 1: PATIENT MOVEMENT & QUEUE */}
      {activeTab === 'movement' && (
        <div className="bg-white rounded-2xl p-4 space-y-3 lg:min-h-[80vh]">
          <div className="flex items-center justify-between flex-wrap gap-2">
            {/* Segmented Queue Filter (In-Container Tabs) */}
            <div className="tab-container">
              <button
                onClick={() => setMovementFilter('all')}
                className={movementFilter === 'all' ? 'tab-btn-active' : 'tab-btn-inactive'}
              >
                All patients ({patientList.length})
              </button>
              <button
                onClick={() => setMovementFilter('waiting')}
                className={movementFilter === 'waiting' ? 'tab-btn-active' : 'tab-btn-inactive'}
              >
                Waiting triage
              </button>
              <button
                onClick={() => setMovementFilter('completed')}
                className={movementFilter === 'completed' ? 'tab-btn-active' : 'tab-btn-inactive'}
              >
                Discharged / In clinic
              </button>
            </div>

            <span className="text-xs text-gray-400 font-normal">
              Showing {filteredPatients.length} active visits
            </span>
          </div>

          {/* Patients Table */}
          <div className="overflow-x-auto rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                <tr>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">Age / Gender</th>
                  <th className="py-2.5 px-3">Payer / Insurance</th>
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3">Assigned Staff</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPatients.map(p => (
                  <tr key={p.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{p.mrn}</td>
                    <td className="py-2.5 px-3">
                      <button
                        onClick={() => onOpenPatientFile(p)}
                        className="font-medium text-gray-900 hover:text-[#2a52be] text-left transition"
                      >
                        {p.full_name}
                      </button>
                      {/* <div className="text-[10px] text-gray-400">{p.age} &bull; {p.gender}</div> */}
                    </td>
                    <td className="py-2.5 px-3 text-gray-700 font-normal">{p.age}/{p.gender}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                        p.payer_type === 'NHIF'
                          ? 'bg-emerald-50 text-emerald-700'
                          : p.payer_type === 'STRATERGY'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {p.payer_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700 font-normal">{p.current_dept}</td>
                    <td className="py-2.5 px-3 text-gray-500 font-normal">{p.assigned_to}</td>
                    <td className="py-2.5 px-3">
                      <span className="text-[10px] font-normal text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onAssignForward(p)}
                          className="px-2.5 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-[11px] font-normal rounded-lg transition flex items-center gap-1"
                        >
                          <Send className="w-3 h-3 " />
                          <span>Forward</span>
                        </button>
                        <button
                          onClick={() => onOpenPatientFile(p)}
                          className="px-2.5 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-[11px] font-normal rounded-lg transition flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>File</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: REGISTRATION FORM */}
      {activeTab === 'register' && (
        <div className="bg-white rounded-2xl p-5 w-full lg:min-h-[80vh]">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Register New Patient</h2>
            <p className="text-xs text-gray-400 font-normal">Generate patient file and issue outpatient visit</p>
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Claudia"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs focus:ring-1 focus:ring-[#2a52be]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Surname *</label>
                <input
                  type="text"
                  required
                  placeholder="Kombe"
                  value={formData.surname}
                  onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs focus:ring-1 focus:ring-[#2a52be]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="0755297783"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Insurer / Scheme</label>
                <select
                  value={formData.insurer}
                  onChange={(e) => setFormData({ ...formData, insurer: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                >
                  <option value="UNINSURED">Cash / Uninsured</option>
                  <option value="NHIF">NHIF Insured</option>
                  <option value="STRATERGY">Strategis Insurance</option>
                  <option value="JUBILEE">Jubilee</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Insurance Membership No</label>
                <input
                  type="text"
                  placeholder="e.g. 101102077629"
                  value={formData.insuranceNo}
                  onChange={(e) => setFormData({ ...formData, insuranceNo: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setActiveTab('movement')}
                className="px-4 py-2 text-xs text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-medium text-white bg-[#2a52be] hover:bg-[#2345a3] rounded-lg transition"
              >
                Save & Start Visit
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SUBTAB 3: MERGE RECORDS */}
      {activeTab === 'merge' && (
        <div className="bg-white rounded-2xl p-5 w-full space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Merge Duplicate Records</h2>
            <p className="text-xs text-gray-400 font-normal">Consolidate clinical encounters into primary file</p>
          </div>

          <form onSubmit={handleMergeSubmit} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Primary Patient (Keep) *</label>
                <select
                  value={primaryId}
                  onChange={(e) => setPrimaryId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  required
                >
                  <option value="">-- Select Master File --</option>
                  {patientList.map(p => (
                    <option key={p.id} value={p.id}>{p.full_name} ({p.mrn})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Duplicate Patient (Merge into Primary) *</label>
                <select
                  value={duplicateId}
                  onChange={(e) => setDuplicateId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  required
                >
                  <option value="">-- Select Duplicate --</option>
                  {patientList.map(p => (
                    <option key={p.id} value={p.id}>{p.full_name} ({p.mrn})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-4 py-2 text-xs text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition font-normal"
              >
                Merge into primary file
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SUBTAB 4: CREDITORS */}
      {activeTab === 'creditors' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 lg:min-h-[80vh]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Creditor Companies & Corporate Schemes</h2>
              <p className="text-xs text-gray-400 font-normal">Pre-approved institutional billing accounts</p>
            </div>
            <button
              onClick={() => triggerToast("Add corporate scheme dialog")}
              className="px-3 py-2 bg-[#2a52be] text-white rounded-xl text-xs font-normal"
            >
              + Add scheme
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl">
            <table className="w-full  text-left text-xs">
              <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Company Code</th>
                  <th className="py-2.5 px-3">Name</th>
                  <th className="py-2.5 px-3">Contact</th>
                  <th className="py-2.5 px-3">Address</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {creditorList.map(c => (
                  <tr key={c.id}>
                    <td className="py-2.5 px-3 font-mono text-gray-800">{c.company_number}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{c.name}</td>
                    <td className="py-2.5 px-3 text-gray-600">{c.phone}</td>
                    <td className="py-2.5 px-3 text-gray-500">{c.address}</td>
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

    </div>
  );
}
