import React, { useState, useMemo } from 'react';
import {
  Stethoscope,
  Activity,
  Pill,
  FlaskConical,
  FileText,
  Bed,
  CheckCircle2,
  Search,
  Eye,
  Send,
  Clock,
  Users,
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

const INITIAL_DOCTOR_PATIENTS = [
  {
    id: 'P002',
    mrn: '24 05 21',
    visit_id: 'V-882',
    full_name: 'AMINA SALUM SAID',
    age: '28 Years',
    gender: 'Female',
    payer_type: 'NHIF',
    bp: '118/76',
    temp: '37.1',
    pulse: '80',
    spo2: '98%',
    status: 'In Consultation',
    chief_complaint: 'Headache and joint pain for 3 days'
  },
  {
    id: 'P001',
    mrn: '10 05 21',
    visit_id: 'V-881',
    full_name: 'CLAUDIA KAMILI KOMBE',
    age: '32 Years',
    gender: 'Female',
    payer_type: 'UNINSURED',
    bp: '120/80',
    temp: '36.8',
    pulse: '76',
    spo2: '99%',
    status: 'Waiting Doctor',
    chief_complaint: 'Persistent dry cough and fatigue'
  },
  {
    id: 'P003',
    mrn: '37 05 21',
    visit_id: 'V-883',
    full_name: 'RASHID BAKARI OMARI',
    age: '45 Years',
    gender: 'Male',
    payer_type: 'UNINSURED',
    bp: '142/95',
    temp: '38.4',
    pulse: '92',
    spo2: '96%',
    status: 'Waiting Doctor',
    chief_complaint: 'High grade fever with chills and nausea'
  },
  {
    id: 'P004',
    mrn: '41 05 21',
    visit_id: 'V-884',
    full_name: 'JOHN MICHAEL MWANGI',
    age: '55 Years',
    gender: 'Male',
    payer_type: 'STRATERGY',
    bp: '135/85',
    temp: '36.9',
    pulse: '72',
    spo2: '98%',
    status: 'Waiting Doctor',
    chief_complaint: 'Routine hypertension follow-up'
  }
];

export default function DoctorModule({
  patients = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [doctorPatients, setDoctorPatients] = useState(
    patients.length > 0 ? patients : INITIAL_DOCTOR_PATIENTS
  );

  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [payerFilter, setPayerFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Wide Popup Consultation Window
  const [activePatient, setActivePatient] = useState(null);
  const [modalTab, setModalTab] = useState('clinical'); // clinical, diagnosis, prescriptions, orders, admission

  // Clinical Consultation State
  const [notes, setNotes] = useState({
    history:
      'Patient reports progressive headache, body weakness, and chills for the past 3 days. No cough or chest pain. No known drug allergies.',
    exam:
      'Alert, febrile to touch. Chest clear bilaterally, heart sounds S1+S2 regular. Abdomen soft, non-tender. ENT unremarkable.',
    plan: 'Request rapid malaria test and full blood picture. Prescribe symptomatic analgesics.'
  });

  // Diagnoses List
  const [diagnoses, setDiagnoses] = useState([
    { code: 'B54', name: 'Unspecified malaria', type: 'Primary' },
    { code: 'R51', name: 'Headache', type: 'Secondary' }
  ]);
  const [newDiagnosisCode, setNewDiagnosisCode] = useState('I10');
  const [newDiagnosisName, setNewDiagnosisName] = useState('Essential (primary) hypertension');

  // Prescriptions List
  const [prescriptions, setPrescriptions] = useState([
    { id: '1', drug: 'Artemether-Lumefantrine 20/120mg', dosage: '4 tabs twice daily', duration: '3 days', qty: 24 },
    { id: '2', drug: 'Paracetamol 500mg Tabs', dosage: '1g (2 tabs) 3 times daily', duration: '5 days', qty: 30 }
  ]);
  const [newDrug, setNewDrug] = useState({ name: '', dosage: '', duration: '', qty: 10 });

  // Lab Orders
  const [labOrders, setLabOrders] = useState([
    { id: '1', test: 'Malaria Rapid Diagnostic Test (mRDT)', status: 'Ordered' },
    { id: '2', test: 'Full Blood Picture (FBP)', status: 'Ordered' }
  ]);

  // Admission state
  const [targetWard, setTargetWard] = useState('Medical Ward (General)');
  const [admissionReason, setAdmissionReason] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = doctorPatients.length;
    const waiting = doctorPatients.filter((p) => p.status === 'Waiting Doctor').length;
    const inConsult = doctorPatients.filter((p) => p.status === 'In Consultation').length;
    const completed = doctorPatients.filter((p) => p.status === 'Completed').length;
    return { total, waiting, inConsult, completed };
  }, [doctorPatients]);

  const filteredPatients = useMemo(() => {
    return doctorPatients.filter((p) => {
      if (statusFilter !== 'ALL' && p.status !== statusFilter) return false;
      if (payerFilter !== 'ALL' && p.payer_type !== payerFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.full_name.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          (p.chief_complaint && p.chief_complaint.toLowerCase().includes(q)) ||
          p.visit_id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [doctorPatients, statusFilter, payerFilter, searchQuery]);

  const openConsultModal = (patient) => {
    setActivePatient(patient);
    setModalTab('clinical');
  };

  const handleAddDiagnosis = (e) => {
    e.preventDefault();
    if (!newDiagnosisName.trim()) return;
    setDiagnoses([
      ...diagnoses,
      { code: newDiagnosisCode.trim() || 'R69', name: newDiagnosisName.trim(), type: 'Secondary' }
    ]);
    triggerToast(`Added diagnosis: ${newDiagnosisName}`);
    setNewDiagnosisName('');
  };

  const handleAddPrescription = (e) => {
    e.preventDefault();
    if (!newDrug.name.trim()) return;
    setPrescriptions([
      ...prescriptions,
      {
        id: Date.now().toString(),
        drug: newDrug.name.trim(),
        dosage: newDrug.dosage.trim() || '1 tab twice daily',
        duration: newDrug.duration.trim() || '5 days',
        qty: newDrug.qty
      }
    ]);
    setNewDrug({ name: '', dosage: '', duration: '', qty: 10 });
    triggerToast('Prescription added to patient chart.');
  };

  const handleSaveConsultation = () => {
    if (!activePatient) return;
    setDoctorPatients((prev) =>
      prev.map((p) => (p.id === activePatient.id ? { ...p, status: 'Completed' } : p))
    );
    triggerToast(`Consultation saved for ${activePatient.full_name}. Route to Pharmacy or Lab.`);
    setActivePatient(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Doctor OPD Consultation Workbench
          </h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Outpatient queue, clinical history, ICD-10 diagnosis, electronic prescribing, and diagnostics
          </p>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total OPD queue</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Assigned outpatient visits</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Waiting doctor</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.waiting}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Triage vitals completed</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Stethoscope className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">In consultation</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.inConsult}</div>
            <div className="text-[11px] text-[#2a52be] font-normal mt-1">Active clinician review</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Completed</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.completed}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Sent to Pharmacy or Lab</div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-1.5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="tab-container">
            {[
              { id: 'ALL', label: 'All' },
              { id: 'Waiting Doctor', label: 'Waiting Doctor' },
              { id: 'In Consultation', label: 'In Consultation' },
              { id: 'Completed', label: 'Completed' }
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
                  <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search patient, MRN, complaint..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
            />
          </div>

        {/* <span className="text-xs text-gray-500">Click any patient row to open the consultation window</span> */}
      </div>

      {/* Full-Width Patients Table (Admin Staff Accounts reference style) */}
      <div className="bg-white rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-md">
          <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
            <tr>
              <th className="py-2.5 px-3">MRN</th>
              <th className="py-2.5 px-3">Patient Name</th>
              <th className="py-2.5 px-3">Age</th>
              <th className="py-2.5 px-3">Gender</th>
              <th className="py-2.5 px-3">Payer</th>
              <th className="py-2.5 px-3">BP</th>
              <th className="py-2.5 px-3">Temp</th>
              <th className="py-2.5 px-3">Chief Complaint</th>
              <th className="py-2.5 px-3 text-center">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredPatients.map((p) => (
              <tr
                key={p.id}
                onClick={() => openConsultModal(p)}
                className="hover:bg-[#f8fafd] transition cursor-pointer"
              >
                <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{p.mrn}</td>
                <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                <td className="py-2.5 px-3 text-gray-700">{p.age}</td>
                <td className="py-2.5 px-3 text-gray-700">{p.gender}</td>
                <td className="py-2.5 px-3">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                    {p.payer_type}
                  </span>
                </td>
                <td className="py-2.5 px-3 font-mono text-gray-700">{p.bp}</td>
                <td className="py-2.5 px-3 font-mono text-gray-700">{p.temp}°C</td>
                <td className="py-2.5 px-3 text-gray-700 max-w-xs truncate">{p.chief_complaint}</td>
                <td className="py-2.5 px-3 text-center">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      p.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : p.status === 'In Consultation'
                          ? 'bg-[#eef4ff] text-[#2a52be]'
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
                      openConsultModal(p);
                    }}
                    className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                  >
                    Consult
                  </button>
                </td>
              </tr>
            ))}
            {filteredPatients.length === 0 && (
              <tr>
                <td colSpan={10} className="py-10 text-center text-gray-400">
                  No matching patients in OPD queue.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* WIDE POPUP CONSULTATION WINDOW */}
      {activePatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-5xl p-6 space-y-5 overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activePatient.full_name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Visit {activePatient.visit_id}</p>
              </div>
              <div className="flex items-center gap-2">
                {onOpenPatientFile && (
                  <button
                    type="button"
                    onClick={() => onOpenPatientFile(activePatient)}
                    className="px-3.5 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-xs font-normal rounded-xl transition flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>File</span>
                  </button>
                )}
                {onAssignForward && (
                  <button
                    type="button"
                    onClick={() => onAssignForward(activePatient)}
                    className="px-3.5 py-1.5 bg-[#eef4ff] hover:bg-[#2a52be] hover:text-white text-[#2a52be] text-xs font-normal rounded-xl transition flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Forward</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActivePatient(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Patient & Vitals Metadata Grid */}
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
                <div className="text-[10px] text-gray-500 uppercase">Blood Pressure</div>
                <div className="font-mono font-semibold text-gray-900 mt-0.5">{activePatient.bp} mmHg</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Temp &amp; SpO2</div>
                <div className="font-mono text-gray-900 mt-0.5">
                  {activePatient.temp}°C / {activePatient.spo2 || '98%'}
                </div>
              </div>
            </div>

            {/* Sub-tabs inside Consultation Window */}
            <div className="tab-container overflow-x-auto w-full">
              {[
                { id: 'clinical', label: 'Clinical History', icon: FileText },
                { id: 'diagnosis', label: 'Diagnosis (ICD-10)', icon: Stethoscope },
                { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
                { id: 'orders', label: 'Lab & Imaging', icon: FlaskConical },
                { id: 'admission', label: 'Admit to Ward', icon: Bed }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = modalTab === tab.id;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setModalTab(tab.id)}
                    className={isActive ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* MODAL TAB 1: CLINICAL HISTORY */}
            {modalTab === 'clinical' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                    Chief Complaint &amp; History of Present Illness (HPI)
                  </label>
                  <textarea
                    rows={3}
                    value={notes.history}
                    onChange={(e) => setNotes({ ...notes, history: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                    Physical Examination Findings
                  </label>
                  <textarea
                    rows={3}
                    value={notes.exam}
                    onChange={(e) => setNotes({ ...notes, exam: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                    Treatment Plan &amp; Doctor Notes
                  </label>
                  <textarea
                    rows={2}
                    value={notes.plan}
                    onChange={(e) => setNotes({ ...notes, plan: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs resize-none"
                  />
                </div>
              </div>
            )}

            {/* MODAL TAB 2: DIAGNOSIS (ICD-10) */}
            {modalTab === 'diagnosis' && (
              <div className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800">Recorded ICD-10 Diagnoses</div>

                <div className="space-y-2">
                  {diagnoses.map((d, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 bg-[#f0f3f8] rounded-xl"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-medium text-[#2a52be] bg-white px-2.5 py-0.5 rounded-lg text-[11px]">
                          {d.code}
                        </span>
                        <span className="font-medium text-gray-800">{d.name}</span>
                      </div>
                      <span className="text-[10px] text-gray-500 bg-white px-2.5 py-0.5 rounded-lg">
                        {d.type}
                      </span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddDiagnosis} className="pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2.5">
                  <input
                    type="text"
                    placeholder="ICD code (e.g. B50.9)"
                    value={newDiagnosisCode}
                    onChange={(e) => setNewDiagnosisCode(e.target.value)}
                    className="w-28 px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                  />
                  <input
                    type="text"
                    placeholder="Diagnosis description..."
                    value={newDiagnosisName}
                    onChange={(e) => setNewDiagnosisName(e.target.value)}
                    className="flex-1 min-w-48 px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs font-medium"
                  >
                    Add diagnosis
                  </button>
                </form>
              </div>
            )}

            {/* MODAL TAB 3: PRESCRIPTIONS */}
            {modalTab === 'prescriptions' && (
              <div className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800">Electronic Prescription (Rx)</div>

                <div className="bg-white rounded-2xl overflow-x-auto">
                  <table className="w-full text-left text-md">
                    <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                      <tr>
                        <th className="py-2.5 px-3">Drug / Molecule</th>
                        <th className="py-2.5 px-3">Dosage Instruction</th>
                        <th className="py-2.5 px-3">Duration</th>
                        <th className="py-2.5 px-3">Quantity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {prescriptions.map((rx) => (
                        <tr key={rx.id}>
                          <td className="py-2.5 px-3 font-medium text-gray-900">{rx.drug}</td>
                          <td className="py-2.5 px-3 text-gray-700">{rx.dosage}</td>
                          <td className="py-2.5 px-3 text-gray-600">{rx.duration}</td>
                          <td className="py-2.5 px-3 text-gray-800 font-mono">{rx.qty}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <form
                  onSubmit={handleAddPrescription}
                  className="pt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-4 gap-3"
                >
                  <input
                    type="text"
                    placeholder="Drug name (e.g. Amoxicillin 500mg)..."
                    value={newDrug.name}
                    onChange={(e) => setNewDrug({ ...newDrug, name: e.target.value })}
                    className="sm:col-span-2 px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Dose (1 tab 3x daily)"
                    value={newDrug.dosage}
                    onChange={(e) => setNewDrug({ ...newDrug, dosage: e.target.value })}
                    className="px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs font-normal"
                  >
                    Add drug
                  </button>
                </form>
              </div>
            )}

            {/* MODAL TAB 4: LAB & IMAGING ORDERS */}
            {modalTab === 'orders' && (
              <div className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800">Diagnostics &amp; Imaging Orders</div>

                <div className="space-y-2">
                  {labOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="flex items-center justify-between p-3 bg-[#f0f3f8] rounded-xl"
                    >
                      <span className="font-medium text-gray-800">{ord.test}</span>
                      <span className="text-[10px] text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full font-normal">
                        {ord.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLabOrders([
                        ...labOrders,
                        { id: Date.now().toString(), test: 'Urinalysis (Complete)', status: 'Ordered' }
                      ]);
                      triggerToast('Urinalysis test ordered.');
                    }}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-normal"
                  >
                    Order Urinalysis
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLabOrders([
                        ...labOrders,
                        { id: Date.now().toString(), test: 'Chest X-Ray PA', status: 'Ordered' }
                      ]);
                      triggerToast('Chest X-Ray ordered.');
                    }}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-normal"
                  >
                    Order Chest X-Ray
                  </button>
                </div>
              </div>
            )}

            {/* MODAL TAB 5: ADMIT TO WARD */}
            {modalTab === 'admission' && (
              <div className="space-y-4 text-xs">
                <div className="text-xs font-semibold text-gray-800">Inpatient Admission Order</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#f0f3f8] rounded-xl">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Target Ward</label>
                    <CustomDropdown
                      value={targetWard}
                      onChange={setTargetWard}
                      options={[
                        { value: 'Medical Ward (General)', label: 'Medical Ward (General)' },
                        { value: 'Surgical Ward', label: 'Surgical Ward' },
                        { value: 'Paediatric Ward', label: 'Paediatric Ward' },
                        { value: 'ICU / HDU', label: 'ICU / HDU' }
                      ]}
                      className="w-full px-3.5 py-2 bg-white rounded-xl text-xs text-gray-800 border-0 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Admission Reason</label>
                    <input
                      type="text"
                      placeholder="Severe malaria, close monitoring required"
                      value={admissionReason}
                      onChange={(e) => setAdmissionReason(e.target.value)}
                      className="w-full px-3.5 py-2 bg-white rounded-xl border-0 text-xs"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    triggerToast(`Patient ${activePatient.full_name} admitted to ${targetWard}.`);
                    setActivePatient(null);
                  }}
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl text-xs font-normal"
                >
                  Confirm ward admission
                </button>
              </div>
            )}

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 pt-3 border-t border-gray-100 text-xs">
              <button
                type="button"
                onClick={() => setActivePatient(null)}
                className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSaveConsultation}
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Save &amp; complete consultation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
