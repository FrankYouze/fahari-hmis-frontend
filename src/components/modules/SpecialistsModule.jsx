import React, { useState, useMemo } from 'react';
import {
  Eye,
  Activity,
  CheckCircle2,
  Sparkles,
  Users,
  Plus,
  Search,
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

const INITIAL_SPECIALIST_PATIENTS = [
  {
    id: 'SPC-001',
    full_name: 'CLAUDIA KAMILI KOMBE',
    mrn: '4 05 21',
    clinic: 'Dental',
    specialist: 'Dr. Jackson Robert',
    payer: 'UNINSURED',
    reason: 'Tooth #16 Caries Evaluation',
    status: 'Waiting',
    tooth: '16',
    dental_condition: 'Dental Caries (Filling)'
  },
  {
    id: 'SPC-002',
    full_name: 'REHEMA JOHN SHAYO',
    mrn: '3 05 21',
    clinic: 'Eye',
    specialist: 'Dr. Rugilae Mkude',
    payer: 'NHIF',
    reason: 'Refraction & Visual Acuity Check',
    status: 'In Consultation',
    re: '6/6',
    le: '6/9',
    iop: '16 mmHg',
    optical_advice: ''
  },
  {
    id: 'SPC-003',
    full_name: 'JOHN MICHAEL MWANGI',
    mrn: '41 05 21',
    clinic: 'Physiotherapy',
    specialist: 'Dr. Jackson Robert',
    payer: 'STRATERGY',
    reason: 'Lumbar Spine Traction Session 3',
    status: 'Waiting',
    session_note: 'Lumbar Spine Traction (Mechanical) - Session 3 of 6'
  },
  {
    id: 'SPC-004',
    full_name: 'AMINA SALUM SAID',
    mrn: '24 05 21',
    clinic: 'Eye',
    specialist: 'Dr. Rugilae Mkude',
    payer: 'NHIF',
    reason: 'Post-cataract Follow-up',
    status: 'Completed',
    re: '6/6',
    le: '6/6',
    iop: '14 mmHg',
    optical_advice: '+1.50 DS both eyes for reading'
  }
];

export default function SpecialistsModule({
  onOpenPatientFile,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('queue'); // queue, dental, eye, physio
  const [specialistPatients, setSpecialistPatients] = useState(INITIAL_SPECIALIST_PATIENTS);

  // Filters
  const [clinicFilter, setClinicFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for selected patient
  const [activePatient, setActivePatient] = useState(null);

  // Add Referral Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReferral, setNewReferral] = useState({
    full_name: '',
    mrn: '',
    clinic: 'Dental',
    payer: 'UNINSURED',
    reason: ''
  });

  // Dental form state (shared for modal and direct dental tab)
  const [selectedTooth, setSelectedTooth] = useState('11');
  const [dentalCondition, setDentalCondition] = useState('Dental Caries (Filling)');

  // Eye form state
  const [visualAcuity, setVisualAcuity] = useState({
    re: '6/6',
    le: '6/9',
    iop: '16 mmHg',
    advice: ''
  });

  // Physio note state
  const [physioNote, setPhysioNote] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = specialistPatients.length;
    const dental = specialistPatients.filter((p) => p.clinic === 'Dental').length;
    const eye = specialistPatients.filter((p) => p.clinic === 'Eye').length;
    const physio = specialistPatients.filter((p) => p.clinic === 'Physiotherapy').length;
    return { total, dental, eye, physio };
  }, [specialistPatients]);

  const filteredPatients = useMemo(() => {
    return specialistPatients.filter((p) => {
      if (clinicFilter !== 'ALL' && p.clinic !== clinicFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          p.full_name.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          p.clinic.toLowerCase().includes(q) ||
          p.specialist.toLowerCase().includes(q) ||
          p.reason.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [specialistPatients, clinicFilter, searchQuery]);

  const openConsultModal = (patient) => {
    setActivePatient(patient);
    if (patient.clinic === 'Dental') {
      setSelectedTooth(patient.tooth || '11');
      setDentalCondition(patient.dental_condition || 'Dental Caries (Filling)');
    } else if (patient.clinic === 'Eye') {
      setVisualAcuity({
        re: patient.re || '6/6',
        le: patient.le || '6/9',
        iop: patient.iop || '16 mmHg',
        advice: patient.optical_advice || ''
      });
    } else {
      setPhysioNote(patient.session_note || '');
    }
  };

  const handleSaveConsultation = () => {
    if (!activePatient) return;
    const updated = {
      ...activePatient,
      status: 'Completed',
      tooth: selectedTooth,
      dental_condition: dentalCondition,
      re: visualAcuity.re,
      le: visualAcuity.le,
      iop: visualAcuity.iop,
      optical_advice: visualAcuity.advice,
      session_note: physioNote
    };
    setSpecialistPatients((prev) => prev.map((p) => (p.id === activePatient.id ? updated : p)));
    setActivePatient(null);
    triggerToast(`${activePatient.clinic} consultation completed for ${activePatient.full_name}.`);
  };

  const handleAddReferral = (e) => {
    e.preventDefault();
    if (!newReferral.full_name.trim()) return;
    const nextNum = String(specialistPatients.length + 1).padStart(3, '0');
    const specialistName =
      newReferral.clinic === 'Eye' ? 'Dr. Rugilae Mkude' : 'Dr. Jackson Robert';
    const created = {
      id: `SPC-${nextNum}`,
      full_name: newReferral.full_name.trim().toUpperCase(),
      mrn: newReferral.mrn.trim() || `${Math.floor(Math.random() * 89 + 10)} 05 21`,
      clinic: newReferral.clinic,
      specialist: specialistName,
      payer: newReferral.payer,
      reason: newReferral.reason.trim() || `${newReferral.clinic} Specialist Review`,
      status: 'Waiting'
    };
    setSpecialistPatients([created, ...specialistPatients]);
    setShowAddModal(false);
    setNewReferral({ full_name: '', mrn: '', clinic: 'Dental', payer: 'UNINSURED', reason: '' });
    triggerToast(`Added ${created.full_name} to ${created.clinic} Clinic queue.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Specialized Clinical Consultations
          </h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Dental clinic charting, ophthalmology refraction, and physical rehabilitation queues
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5 transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add specialist referral</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total referrals</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Across all specialist clinics</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Dental clinic</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.dental}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">FDI charting &amp; procedures</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Ophthalmology</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.eye}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Refraction &amp; IOP checks</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Physiotherapy</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.physio}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Rehabilitation sessions</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'queue', label: `Specialist Patients (${specialistPatients.length})` },
          { id: 'dental', label: 'Dental Clinic & FDI Charting' },
          { id: 'eye', label: 'Eye & Ophthalmology' },
          { id: 'physio', label: 'Physiotherapy & Rehab' }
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

      {/* TAB 1: SPECIALIST PATIENTS QUEUE TABLE */}
      {activeTab === 'queue' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="tab-container">
                {[
                  { id: 'ALL', label: 'All Clinics' },
                  { id: 'Dental', label: 'Dental' },
                  { id: 'Eye', label: 'Eye' },
                  { id: 'Physiotherapy', label: 'Physiotherapy' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setClinicFilter(opt.id)}
                    className={clinicFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search patient, MRN, specialist..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
                />
              </div>
            </div>

            <span className="text-xs text-gray-500">Click any patient row to open specialist consultation</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Ref ID</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Clinic</th>
                  <th className="py-2.5 px-3">Specialist</th>
                  <th className="py-2.5 px-3">Reason for Visit</th>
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
                    <td className="py-2.5 px-3 font-mono text-gray-700">{p.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{p.mrn}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#eef4ff] text-[#2a52be]">
                        {p.clinic}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{p.specialist}</td>
                    <td className="py-2.5 px-3 text-gray-700">{p.reason}</td>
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
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      No matching specialist referrals found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: DENTAL */}
      {activeTab === 'dental' && (
        <div className="bg-white rounded-2xl p-6 space-y-5 text-md">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">FDI World Dental Federation Charting</h2>
            <p className="text-xs text-gray-500 font-normal mt-0.5">
              Click tooth number to log pathology or treatment plan
            </p>
          </div>

          <div className="p-5 bg-[#f0f3f8] rounded-xl space-y-4">
            <div className="text-[11px] font-medium text-gray-600 text-center">Maxillary Upper Arch</div>
            <div className="flex justify-center flex-wrap gap-2">
              {['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'].map((tooth) => (
                <button
                  type="button"
                  key={tooth}
                  onClick={() => setSelectedTooth(tooth)}
                  className={`w-9 h-9 rounded-lg font-mono text-xs font-medium transition ${
                    selectedTooth === tooth
                      ? 'bg-[#2a52be] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tooth}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-medium text-gray-600 text-center pt-2">Mandibular Lower Arch</div>
            <div className="flex justify-center flex-wrap gap-2">
              {['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'].map((tooth) => (
                <button
                  type="button"
                  key={tooth}
                  onClick={() => setSelectedTooth(tooth)}
                  className={`w-9 h-9 rounded-lg font-mono text-xs font-medium transition ${
                    selectedTooth === tooth
                      ? 'bg-[#2a52be] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tooth}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Selected Tooth</label>
              <input
                type="text"
                readOnly
                value={`Tooth #${selectedTooth}`}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-medium text-[#2a52be]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Condition / Procedure</label>
              <CustomDropdown
                value={dentalCondition}
                onChange={setDentalCondition}
                options={[
                  { value: 'Dental Caries (Filling)', label: 'Dental Caries (Filling)' },
                  { value: 'Root Canal Treatment (RCT)', label: 'Root Canal Treatment (RCT)' },
                  { value: 'Surgical Extraction', label: 'Surgical Extraction' },
                  { value: 'Scaling & Polishing', label: 'Scaling & Polishing' }
                ]}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => triggerToast(`Tooth #${selectedTooth} marked with ${dentalCondition}. Record saved.`)}
              className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save Dental Chart</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: EYE */}
      {activeTab === 'eye' && (
        <div className="bg-white rounded-2xl p-6 space-y-5 text-md w-full">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Ophthalmic Examination &amp; Refraction</h2>
            <p className="text-xs text-gray-500 font-normal mt-0.5">
              Snellen visual acuity, intraocular pressure (IOP), and fundoscopy
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Right Eye (OD) Acuity</label>
              <input
                type="text"
                value={visualAcuity.re}
                onChange={(e) => setVisualAcuity({ ...visualAcuity, re: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Left Eye (OS) Acuity</label>
              <input
                type="text"
                value={visualAcuity.le}
                onChange={(e) => setVisualAcuity({ ...visualAcuity, le: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Intraocular Pressure</label>
              <input
                type="text"
                value={visualAcuity.iop}
                onChange={(e) => setVisualAcuity({ ...visualAcuity, iop: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
              Spectacle Prescription / Optical Advice
            </label>
            <input
              type="text"
              placeholder="e.g. +1.50 DS both eyes for reading"
              value={visualAcuity.advice}
              onChange={(e) => setVisualAcuity({ ...visualAcuity, advice: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast('Eye exam and optical prescription saved.')}
              className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs rounded-xl font-normal"
            >
              Save Eye Record
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: PHYSIO */}
      {activeTab === 'physio' && (
        <div className="bg-white rounded-2xl p-6 space-y-5 text-md w-full">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Physiotherapy &amp; Rehabilitation</h2>
            <p className="text-xs text-gray-500 font-normal mt-0.5">
              Physical therapy sessions, joint mobility exercise, and post-stroke rehab
            </p>
          </div>

          <div className="p-4 bg-[#f0f3f8] rounded-xl space-y-3">
            <div className="text-[11px] font-medium text-gray-700">Prescribed Therapy Modalities</div>
            <div className="space-y-2">
              <div className="flex justify-between bg-white px-4 py-2.5 rounded-lg text-xs text-gray-700">
                <span>Lumbar Spine Traction (Mechanical)</span>
                <span className="text-emerald-700 font-medium">Session 3 of 6</span>
              </div>
              <div className="flex justify-between bg-white px-4 py-2.5 rounded-lg text-xs text-gray-700">
                <span>Therapeutic Ultrasound 1MHz</span>
                <span className="text-emerald-700 font-medium">Completed</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast('Physiotherapy session logged successfully.')}
              className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs rounded-xl font-normal"
            >
              Record Therapy Session
            </button>
          </div>
        </div>
      )}

      {/* POPUP MODAL: SPECIALIST PATIENT CONSULTATION */}
      {activePatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">
                  {activePatient.clinic} Consultation: {activePatient.full_name}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">Referral {activePatient.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePatient(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Patient Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                <div className="font-mono text-gray-900 mt-0.5">{activePatient.mrn}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Clinic</div>
                <div className="font-medium text-[#2a52be] mt-0.5">{activePatient.clinic}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Specialist</div>
                <div className="text-gray-800 mt-0.5">{activePatient.specialist}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Payer</div>
                <div className="text-gray-800 mt-0.5">{activePatient.payer}</div>
              </div>
            </div>

            {/* Clinic-specific interactive controls */}
            {activePatient.clinic === 'Dental' && (
              <div className="space-y-4">
                <div className="p-4 bg-[#f0f3f8] rounded-xl space-y-3">
                  <div className="text-[11px] font-medium text-gray-600 text-center">Select Tooth (FDI)</div>
                  <div className="flex justify-center flex-wrap gap-1.5">
                    {['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'].map((tooth) => (
                      <button
                        type="button"
                        key={tooth}
                        onClick={() => setSelectedTooth(tooth)}
                        className={`w-8 h-8 rounded-lg font-mono text-xs font-medium transition ${
                          selectedTooth === tooth ? 'bg-[#2a52be] text-white' : 'bg-white text-gray-700'
                        }`}
                      >
                        {tooth}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Selected Tooth</label>
                    <input
                      type="text"
                      readOnly
                      value={`Tooth #${selectedTooth}`}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 font-medium text-[#2a52be]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Procedure</label>
                    <CustomDropdown
                      value={dentalCondition}
                      onChange={setDentalCondition}
                      options={[
                        { value: 'Dental Caries (Filling)', label: 'Dental Caries (Filling)' },
                        { value: 'Root Canal Treatment (RCT)', label: 'Root Canal Treatment (RCT)' },
                        { value: 'Surgical Extraction', label: 'Surgical Extraction' },
                        { value: 'Scaling & Polishing', label: 'Scaling & Polishing' }
                      ]}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {activePatient.clinic === 'Eye' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Right Eye (OD)</label>
                    <input
                      type="text"
                      value={visualAcuity.re}
                      onChange={(e) => setVisualAcuity({ ...visualAcuity, re: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Left Eye (OS)</label>
                    <input
                      type="text"
                      value={visualAcuity.le}
                      onChange={(e) => setVisualAcuity({ ...visualAcuity, le: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">IOP</label>
                    <input
                      type="text"
                      value={visualAcuity.iop}
                      onChange={(e) => setVisualAcuity({ ...visualAcuity, iop: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Optical Advice</label>
                  <input
                    type="text"
                    placeholder="e.g. +1.50 DS both eyes for reading"
                    value={visualAcuity.advice}
                    onChange={(e) => setVisualAcuity({ ...visualAcuity, advice: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                  />
                </div>
              </div>
            )}

            {activePatient.clinic === 'Physiotherapy' && (
              <div className="space-y-3 text-xs">
                <label className="block text-[11px] font-medium text-gray-600">
                  Therapy Session &amp; Progress Notes
                </label>
                <textarea
                  rows={3}
                  value={physioNote}
                  onChange={(e) => setPhysioNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 resize-none"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 text-xs">
              <div>
                {onOpenPatientFile && (
                  <button
                    type="button"
                    onClick={() => onOpenPatientFile(activePatient)}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Patient file</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleSaveConsultation}
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Complete &amp; save consultation</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD SPECIALIST REFERRAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Add Specialist Referral</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddReferral} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GRACE PETER MWAMBA"
                  value={newReferral.full_name}
                  onChange={(e) => setNewReferral({ ...newReferral, full_name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Clinic</label>
                  <CustomDropdown
                    value={newReferral.clinic}
                    onChange={(val) => setNewReferral({ ...newReferral, clinic: val })}
                    options={[
                      { value: 'Dental', label: 'Dental Clinic' },
                      { value: 'Eye', label: 'Eye & Ophthalmology' },
                      { value: 'Physiotherapy', label: 'Physiotherapy' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Payer</label>
                  <CustomDropdown
                    value={newReferral.payer}
                    onChange={(val) => setNewReferral({ ...newReferral, payer: val })}
                    options={[
                      { value: 'UNINSURED', label: 'Uninsured' },
                      { value: 'NHIF', label: 'NHIF' },
                      { value: 'STRATERGY', label: 'Strategy' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Reason for Visit</label>
                <input
                  type="text"
                  placeholder="e.g. Routine dental checkup"
                  value={newReferral.reason}
                  onChange={(e) => setNewReferral({ ...newReferral, reason: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Add referral
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
