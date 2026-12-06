import React, { useState, useMemo } from 'react';
import {
  Activity,
  Bandage,
  Syringe,
  Baby,
  Bed,
  Eye,
  Send,
  CheckCircle2,
  Search,
  ChevronDown,
  X,
  Clock,
  AlertCircle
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

const INITIAL_NURSE_PATIENTS = [
  {
    id: 'P001',
    mrn: '10 05 21',
    visit_id: 'V-881',
    full_name: 'CLAUDIA KAMILI KOMBE',
    age: '32 Years',
    gender: 'Female',
    payer_type: 'UNINSURED',
    priority: 'Normal',
    bp: '120/80',
    temp: '36.8',
    pulse: '76',
    weight: '62',
    respiration: '18',
    spo2: '99',
    status: 'Waiting Vitals'
  },
  {
    id: 'P002',
    mrn: '24 05 21',
    visit_id: 'V-882',
    full_name: 'AMINA SALUM SAID',
    age: '28 Years',
    gender: 'Female',
    payer_type: 'NHIF',
    priority: 'Normal',
    bp: '118/76',
    temp: '37.1',
    pulse: '80',
    weight: '58',
    respiration: '18',
    spo2: '98',
    status: 'In Triage'
  },
  {
    id: 'P003',
    mrn: '37 05 21',
    visit_id: 'V-883',
    full_name: 'RASHID BAKARI OMARI',
    age: '45 Years',
    gender: 'Male',
    payer_type: 'UNINSURED',
    priority: 'Urgent',
    bp: '142/95',
    temp: '38.4',
    pulse: '92',
    weight: '74',
    respiration: '22',
    spo2: '96',
    status: 'High Fever'
  },
  {
    id: 'P006',
    mrn: '62 05 21',
    visit_id: 'V-886',
    full_name: 'REHEMA JOHN SHAYO',
    age: '38 Years',
    gender: 'Female',
    payer_type: 'NHIF',
    priority: 'Normal',
    bp: '125/82',
    temp: '37.0',
    pulse: '74',
    weight: '65',
    respiration: '17',
    spo2: '99',
    status: 'Waiting Vitals'
  }
];

export default function NurseModule({
  patients = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [subSection, setSubSection] = useState('opd'); // opd, dressing, injection, inpatient, rch
  const [nursePatients, setNursePatients] = useState(
    patients.length > 0 ? patients : INITIAL_NURSE_PATIENTS
  );

  // Filters
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for active patient
  const [activePatient, setActivePatient] = useState(null);
  const [vitals, setVitals] = useState({
    temperature: '37.0',
    bp: '120/80',
    pulse: '78',
    weight: '64',
    respiration: '18',
    spo2: '98',
    notes: ''
  });

  // Dressing / Injection materials
  const [materials, setMaterials] = useState([
    { name: 'Sterile Gauze pack', qty: 2, useType: 'Disposable' },
    { name: 'Povidone Iodine 100ml', qty: 1, useType: 'Disposable' }
  ]);
  const [newMatName, setNewMatName] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = nursePatients.length;
    const waiting = nursePatients.filter((p) => p.status !== 'Vitals Recorded').length;
    const recorded = nursePatients.filter((p) => p.status === 'Vitals Recorded').length;
    const urgent = nursePatients.filter((p) => p.priority === 'Urgent').length;
    return { total, waiting, recorded, urgent };
  }, [nursePatients]);

  const filteredPatients = useMemo(() => {
    return nursePatients.filter((p) => {
      if (priorityFilter !== 'ALL' && p.priority !== priorityFilter) return false;
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.full_name.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          p.visit_id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [nursePatients, priorityFilter, statusFilter, searchQuery]);

  const openPatientModal = (patient) => {
    setActivePatient(patient);
    setVitals({
      temperature: patient.temp || '37.0',
      bp: patient.bp || '120/80',
      pulse: patient.pulse || '78',
      weight: patient.weight || '64',
      respiration: patient.respiration || '18',
      spo2: patient.spo2 || '98',
      notes: patient.notes || ''
    });
  };

  const handleSaveVitals = (e) => {
    e.preventDefault();
    if (!activePatient) return;
    const updatedPatient = {
      ...activePatient,
      temp: vitals.temperature,
      bp: vitals.bp,
      pulse: vitals.pulse,
      weight: vitals.weight,
      respiration: vitals.respiration,
      spo2: vitals.spo2,
      notes: vitals.notes,
      status: 'Vitals Recorded'
    };
    setNursePatients((prev) => prev.map((p) => (p.id === activePatient.id ? updatedPatient : p)));
    setActivePatient(null);
    triggerToast(`Vitals recorded for ${activePatient.full_name}. Forwarded to Doctor.`);
    if (onAssignForward) onAssignForward(updatedPatient);
  };

  const handleAddMaterial = () => {
    if (!newMatName.trim()) return;
    setMaterials([...materials, { name: newMatName.trim(), qty: 1, useType: 'Disposable' }]);
    setNewMatName('');
    triggerToast('Material added to procedure record.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Nurse Station &amp; Triage</h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Vital signs measurement, wound dressing, injections, and ward treatment sheets
          </p>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Nurse queue</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Assigned patients</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Awaiting triage</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.waiting}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Pending vitals check</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Urgent priority</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.urgent}</div>
            <div className="text-[11px] text-rose-700 font-normal mt-1">Immediate attention</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Vitals recorded</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.recorded}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Routed to Doctor OPD</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'opd', label: 'OPD Triage Station', icon: Activity },
          { id: 'dressing', label: 'Dressing Clinic', icon: Bandage },
          { id: 'injection', label: 'Injection Room', icon: Syringe },
          { id: 'inpatient', label: 'Inpatient Treatment Sheet', icon: Bed },
          { id: 'rch', label: 'RCH Maternity', icon: Baby }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = subSection === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setSubSection(tab.id)}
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

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="tab-container">
            {[
              { id: 'ALL', label: 'All' },
              { id: 'Normal', label: 'Normal' },
              { id: 'Urgent', label: 'Urgent' }
            ].map((opt) => (
              <button
                type="button"
                key={opt.id}
                onClick={() => setPriorityFilter(opt.id)}
                className={priorityFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search patient, MRN, visit ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
            />
          </div>

          <CustomDropdown
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'ALL', label: 'All Statuses' },
              { value: 'Waiting Vitals', label: 'Waiting Vitals' },
              { value: 'In Triage', label: 'In Triage' },
              { value: 'High Fever', label: 'High Fever' },
              { value: 'Vitals Recorded', label: 'Vitals Recorded' }
            ]}
            className="w-44 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
          />
        </div>

        <span className="text-xs text-gray-500">Click any patient row to record vitals or procedures</span>
      </div>

      {/* Full-Width Nurse Patients Table (Admin Staff Accounts reference style) */}
      <div className="bg-white rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-md">
          <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
            <tr>
              <th className="py-2.5 px-3">Patient Name</th>
              <th className="py-2.5 px-3">MRN</th>
              <th className="py-2.5 px-3">Visit ID</th>
              <th className="py-2.5 px-3">Age</th>
              <th className="py-2.5 px-3">Payer</th>
              <th className="py-2.5 px-3">Priority</th>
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
                <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                <td className="py-2.5 px-3 font-mono text-gray-500">{p.mrn}</td>
                <td className="py-2.5 px-3 font-mono text-gray-600">{p.visit_id}</td>
                <td className="py-2.5 px-3 text-gray-700">{p.age}</td>
                <td className="py-2.5 px-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                    {p.payer_type}
                  </span>
                </td>
                <td className="py-2.5 px-3">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      p.priority === 'Urgent'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-[#f0f3f8] text-gray-700'
                    }`}
                  >
                    {p.priority}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      p.status === 'Vitals Recorded'
                        ? 'bg-emerald-50 text-emerald-700'
                        : p.status === 'High Fever'
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-amber-50 text-amber-800'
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
                    Triage
                  </button>
                </td>
              </tr>
            ))}
            {filteredPatients.length === 0 && (
              <tr>
                <td colSpan={8} className="py-10 text-center text-gray-400">
                  No matching patients in nurse queue.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* POPUP MODAL: NURSE TRIAGE, VITALS & PROCEDURES */}
      {activePatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activePatient.full_name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Visit {activePatient.visit_id}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPatientFile && onOpenPatientFile(activePatient)}
                  className="px-3 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-xs font-normal rounded-xl transition flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>File</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAssignForward && onAssignForward(activePatient)}
                  className="px-3 py-1.5 bg-[#eef4ff] hover:bg-[#2a52be] hover:text-white text-[#2a52be] text-xs font-normal rounded-xl transition flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Forward</span>
                </button>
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
                <div className="text-[10px] text-gray-500 uppercase">Age &amp; Gender</div>
                <div className="text-gray-800 mt-0.5">
                  {activePatient.age} / {activePatient.gender}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Payer</div>
                <div className="text-gray-800 mt-0.5">{activePatient.payer_type}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Priority</div>
                <div className="font-medium text-gray-900 mt-0.5">{activePatient.priority}</div>
              </div>
            </div>

            {/* OPD VITALS FORM */}
            {subSection === 'opd' && (
              <form onSubmit={handleSaveVitals} className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800">Vital Signs Assessment</div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                      Temperature (°C) *
                    </label>
                    <input
                      type="text"
                      value={vitals.temperature}
                      onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                      Blood Pressure (mmHg) *
                    </label>
                    <input
                      type="text"
                      value={vitals.bp}
                      onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                      Pulse Rate (bpm) *
                    </label>
                    <input
                      type="text"
                      value={vitals.pulse}
                      onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                      Weight (kg) *
                    </label>
                    <input
                      type="text"
                      value={vitals.weight}
                      onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                      Respiration (/min)
                    </label>
                    <input
                      type="text"
                      value={vitals.respiration}
                      onChange={(e) => setVitals({ ...vitals, respiration: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">SpO2 (%)</label>
                    <input
                      type="text"
                      value={vitals.spo2}
                      onChange={(e) => setVitals({ ...vitals, spo2: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                    Triage Observation Notes
                  </label>
                  <textarea
                    rows={2}
                    value={vitals.notes}
                    onChange={(e) => setVitals({ ...vitals, notes: e.target.value })}
                    placeholder="Note visible distress, visual pain score..."
                    className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs resize-none"
                  />
                </div>

                <div className="flex justify-end pt-2 border-t border-gray-100">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white font-medium rounded-xl transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save vitals &amp; route to Doctor</span>
                  </button>
                </div>
              </form>
            )}

            {/* DRESSING & INJECTION */}
            {(subSection === 'dressing' || subSection === 'injection') && (
              <div className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800 capitalize">
                  {subSection} Procedure &amp; Materials
                </div>

                <div className="p-4 bg-[#f0f3f8] rounded-xl space-y-3">
                  <div className="text-[11px] font-medium text-gray-700">Materials Used</div>
                  <div className="space-y-1.5">
                    {materials.map((m, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between text-gray-700 text-xs bg-white px-3.5 py-2 rounded-lg"
                      >
                        <span>{m.name}</span>
                        <span className="text-gray-500 font-normal text-[11px]">
                          {m.qty} pcs ({m.useType})
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="Add material (e.g. Syringe 5ml)..."
                      value={newMatName}
                      onChange={(e) => setNewMatName(e.target.value)}
                      className="flex-1 px-3 py-2 bg-white rounded-lg border-0 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleAddMaterial}
                      className="px-3.5 py-2 bg-gray-800 text-white rounded-lg text-xs"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      triggerToast(`${subSection} service confirmed and recorded.`);
                      setActivePatient(null);
                    }}
                    className="px-5 py-2 bg-[#2a52be] text-white rounded-xl font-normal"
                  >
                    Confirm procedure completed
                  </button>
                </div>
              </div>
            )}

            {/* INPATIENT TREATMENT SHEET */}
            {subSection === 'inpatient' && (
              <div className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800">Ward Treatment Sheet</div>
                <div className="p-4 bg-[#f0f3f8] rounded-xl space-y-2.5">
                  <div className="flex justify-between text-gray-700 bg-white px-3.5 py-2 rounded-lg">
                    <span>ALU 20/120mg Tabs (2 x 3)</span>
                    <span className="text-emerald-700 font-medium">Given (08:00 AM)</span>
                  </div>
                  <div className="flex justify-between text-gray-700 bg-white px-3.5 py-2 rounded-lg">
                    <span>Paracetamol 500mg (3 x 3)</span>
                    <span className="text-emerald-700 font-medium">Given (02:00 PM)</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      triggerToast('Drug dose administered to patient.');
                      setActivePatient(null);
                    }}
                    className="px-5 py-2 bg-[#2a52be] text-white rounded-xl font-normal"
                  >
                    Record dose administered
                  </button>
                </div>
              </div>
            )}

            {/* RCH MATERNITY */}
            {subSection === 'rch' && (
              <div className="py-6 text-center text-gray-500 text-xs space-y-2">
                <Baby className="w-8 h-8 mx-auto text-[#2a52be]" />
                <p className="font-semibold text-gray-800">Reproductive &amp; Child Health (RCH)</p>
                <p className="text-[11px] text-gray-500">Antenatal care and maternal health records</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
