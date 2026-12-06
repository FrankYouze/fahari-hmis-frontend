import React, { useState, useMemo } from 'react';
import {
  Scissors,
  CheckCircle2,
  Clock,
  User,
  Eye,
  Send,
  Plus,
  Search,
  ChevronDown,
  X,
  Activity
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

const INITIAL_SURGERIES = [
  {
    id: 'SRG-001',
    procedure: 'Emergency Appendectomy',
    patient: 'RASHID BAKARI OMARI',
    mrn: '37 05 21',
    surgeon: 'Dr. Floyd Miles',
    anaesthetist: 'Dr. Joseph K.',
    scrub_nurse: 'Sr. Angela Mwita',
    theatre: 'Main Theatre 1',
    time: '11:00 AM',
    status: 'In Theatre',
    priority: 'Emergency',
    op_notes:
      'McBurney incision made. Inflamed appendix visualized with retrocecal orientation. Mesoappendix ligated, base transfixed and inverted. Hemostasis secure. Layered closure.'
  },
  {
    id: 'SRG-002',
    procedure: 'Elective Inguinal Hernia Repair',
    patient: 'JOHN MICHAEL MWANGI',
    mrn: '41 05 21',
    surgeon: 'Dr. Floyd Miles',
    anaesthetist: 'Dr. Joseph K.',
    scrub_nurse: 'Sr. Angela Mwita',
    theatre: 'Theatre 2 (Minor)',
    time: '02:00 PM',
    status: 'Pre-Op Prep',
    priority: 'Elective',
    op_notes: ''
  },
  {
    id: 'SRG-003',
    procedure: 'Laparoscopic Cholecystectomy',
    patient: 'SHEDRACK ABIAS MKUDE',
    mrn: '28 05 21',
    surgeon: 'Dr. Stanslaus Nsemiwe',
    anaesthetist: 'Dr. Joseph K.',
    scrub_nurse: 'Sr. Frank Mkude',
    theatre: 'Main Theatre 1',
    time: '08:30 AM',
    status: 'Recovery Room',
    priority: 'Elective',
    op_notes:
      'Four-port laparoscopic approach. Cystic duct and artery clipped and divided. Gallbladder dissected from hepatic bed without spillage.'
  }
];

const THEATRE_ROOMS = [
  { id: 'RM-1', name: 'Main Theatre 1', type: 'Major General & Laparoscopic', lead: 'Dr. Floyd Miles', nurse: 'Sr. Angela Mwita', status: 'In Use' },
  { id: 'RM-2', name: 'Theatre 2 (Minor)', type: 'Day Case & Minor Procedures', lead: 'Dr. Stanslaus Nsemiwe', nurse: 'Sr. Frank Mkude', status: 'Ready' },
  { id: 'RM-3', name: 'Maternity Theatre', type: 'Obstetric & C-Section Suite', lead: 'Dr. Betty Mushi', nurse: 'Sr. Nengepeta Mtawa', status: 'Standby' }
];

export default function TheatreModule({
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('schedule'); // schedule, pacu, rooms
  const [surgeries, setSurgeries] = useState(INITIAL_SURGERIES);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal state
  const [activeSurgery, setActiveSurgery] = useState(null);
  const [opNotes, setOpNotes] = useState('');

  // Schedule Surgery Modal
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [newSurgeryForm, setNewSurgeryForm] = useState({
    patient: '',
    mrn: '',
    procedure: '',
    theatre: 'Main Theatre 1',
    surgeon: 'Dr. Floyd Miles',
    time: '04:00 PM',
    priority: 'Elective'
  });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = surgeries.length;
    const inTheatre = surgeries.filter((s) => s.status === 'In Theatre').length;
    const preOp = surgeries.filter((s) => s.status === 'Pre-Op Prep').length;
    const pacu = surgeries.filter((s) => s.status === 'Recovery Room').length;
    return { total, inTheatre, preOp, pacu };
  }, [surgeries]);

  const filteredSurgeries = useMemo(() => {
    return surgeries.filter((s) => {
      if (activeTab === 'pacu' && s.status !== 'Recovery Room') return false;
      if (activeTab === 'schedule' && statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (priorityFilter !== 'ALL' && s.priority !== priorityFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          s.patient.toLowerCase().includes(q) ||
          s.mrn.toLowerCase().includes(q) ||
          s.procedure.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.surgeon.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [surgeries, activeTab, statusFilter, priorityFilter, searchQuery]);

  const openSurgeryModal = (surgery) => {
    setActiveSurgery(surgery);
    setOpNotes(surgery.op_notes || '');
  };

  const handleSaveOpNotes = () => {
    if (!activeSurgery) return;
    const updated = { ...activeSurgery, op_notes: opNotes };
    setSurgeries((prev) => prev.map((s) => (s.id === activeSurgery.id ? updated : s)));
    setActiveSurgery(updated);
    triggerToast(`Intra-operative notes saved for ${activeSurgery.patient}.`);
  };

  const handleCompleteSurgery = () => {
    if (!activeSurgery) return;
    const updated = { ...activeSurgery, op_notes: opNotes, status: 'Recovery Room' };
    setSurgeries((prev) => prev.map((s) => (s.id === activeSurgery.id ? updated : s)));
    setActiveSurgery(updated);
    triggerToast(`Surgical record finalized for ${activeSurgery.patient}. Transferred to PACU.`);
  };

  const handleCreateSurgery = (e) => {
    e.preventDefault();
    if (!newSurgeryForm.patient.trim() || !newSurgeryForm.procedure.trim()) return;
    const nextNum = String(surgeries.length + 1).padStart(3, '0');
    const created = {
      id: `SRG-${nextNum}`,
      procedure: newSurgeryForm.procedure.trim(),
      patient: newSurgeryForm.patient.trim().toUpperCase(),
      mrn: newSurgeryForm.mrn.trim() || `${Math.floor(Math.random() * 89 + 10)} 05 21`,
      surgeon: newSurgeryForm.surgeon,
      anaesthetist: 'Dr. Joseph K.',
      scrub_nurse: 'Sr. Angela Mwita',
      theatre: newSurgeryForm.theatre,
      time: newSurgeryForm.time,
      status: 'Pre-Op Prep',
      priority: newSurgeryForm.priority,
      op_notes: ''
    };
    setSurgeries([created, ...surgeries]);
    setShowScheduleModal(false);
    setNewSurgeryForm({
      patient: '',
      mrn: '',
      procedure: '',
      theatre: 'Main Theatre 1',
      surgeon: 'Dr. Floyd Miles',
      time: '04:00 PM',
      priority: 'Elective'
    });
    triggerToast(`Scheduled ${created.procedure} for ${created.patient}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Operating Theatre Suite</h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Surgical schedule, intra-operative records, anaesthesia teams, and PACU handovers
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowScheduleModal(true)}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5 transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Schedule surgery</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Scissors className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Scheduled cases</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Today's theatre list</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">In theatre</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.inTheatre}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Active procedures</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pre-op prep</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.preOp}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Awaiting induction</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Recovery (PACU)</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.pacu}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Post-operative monitoring</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'schedule', label: `Surgical Schedule (${surgeries.length})` },
          { id: 'pacu', label: `Post-Op & PACU (${kpis.pacu})` },
          { id: 'rooms', label: `Theatre Suites (${THEATRE_ROOMS.length})` }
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

      {/* TAB 1 & 2: SURGICAL SCHEDULE / PACU */}
      {(activeTab === 'schedule' || activeTab === 'pacu') && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {activeTab === 'schedule' && (
                <div className="tab-container">
                  {[
                    { id: 'ALL', label: 'All' },
                    { id: 'In Theatre', label: 'In Theatre' },
                    { id: 'Pre-Op Prep', label: 'Pre-Op Prep' },
                    { id: 'Recovery Room', label: 'Recovery Room' }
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
              )}

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search patient, procedure, surgeon..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
                />
              </div>

              <CustomDropdown
                value={priorityFilter}
                onChange={setPriorityFilter}
                options={[
                  { value: 'ALL', label: 'All Priorities' },
                  { value: 'Emergency', label: 'Emergency' },
                  { value: 'Elective', label: 'Elective' }
                ]}
                className="w-40 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <span className="text-xs text-gray-500">Click any patient row to open surgical notes and actions</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Case ID</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Procedure</th>
                  <th className="py-2.5 px-3">Theatre Room</th>
                  <th className="py-2.5 px-3">Lead Surgeon</th>
                  <th className="py-2.5 px-3">Time</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSurgeries.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => openSurgeryModal(s)}
                    className="hover:bg-[#f8fafd] transition cursor-pointer"
                  >
                    <td className="py-2.5 px-3 font-mono text-gray-700">{s.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{s.patient}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{s.mrn}</td>
                    <td className="py-2.5 px-3 text-gray-800">{s.procedure}</td>
                    <td className="py-2.5 px-3 text-gray-700">{s.theatre}</td>
                    <td className="py-2.5 px-3 text-gray-700">{s.surgeon}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-600">{s.time}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          s.status === 'In Theatre'
                            ? 'bg-amber-50 text-amber-800'
                            : s.status === 'Recovery Room'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-[#eef4ff] text-[#2a52be]'
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openSurgeryModal(s);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Open record
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredSurgeries.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-10 text-center text-gray-400">
                      No matching surgical cases found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: THEATRE SUITES */}
      {activeTab === 'rooms' && (
        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-md">
            <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
              <tr>
                <th className="py-2.5 px-3">Suite Name</th>
                <th className="py-2.5 px-3">Specialization</th>
                <th className="py-2.5 px-3">Lead Surgeon</th>
                <th className="py-2.5 px-3">Scrub Nurse</th>
                <th className="py-2.5 px-3 text-center">Availability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {THEATRE_ROOMS.map((rm) => (
                <tr key={rm.id} className="hover:bg-[#f8fafd] transition">
                  <td className="py-2.5 px-3 font-medium text-gray-900">{rm.name}</td>
                  <td className="py-2.5 px-3 text-gray-700">{rm.type}</td>
                  <td className="py-2.5 px-3 text-gray-700">{rm.lead}</td>
                  <td className="py-2.5 px-3 text-gray-700">{rm.nurse}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                        rm.status === 'In Use'
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {rm.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* POPUP MODAL: SURGICAL RECORD & ACTIONS */}
      {activeSurgery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activeSurgery.procedure}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Case ID {activeSurgery.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activeSurgery.status === 'In Theatre'
                      ? 'bg-amber-50 text-amber-900'
                      : activeSurgery.status === 'Recovery Room'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-[#eef4ff] text-[#2a52be]'
                  }`}
                >
                  {activeSurgery.status}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSurgery(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Patient & Theatre Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Patient Name</div>
                <div className="font-semibold text-gray-900 mt-0.5">{activeSurgery.patient}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                <div className="font-mono text-gray-800 mt-0.5">{activeSurgery.mrn}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Theatre Suite</div>
                <div className="text-gray-800 mt-0.5">{activeSurgery.theatre}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Priority</div>
                <div className="text-gray-800 mt-0.5">{activeSurgery.priority}</div>
              </div>
            </div>

            {/* Surgical Team Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-[#f0f3f8] rounded-xl">
                <span className="text-[10px] text-gray-500 block">Lead Surgeon</span>
                <span className="font-medium text-gray-900 mt-0.5 block">{activeSurgery.surgeon}</span>
              </div>
              <div className="p-3.5 bg-[#f0f3f8] rounded-xl">
                <span className="text-[10px] text-gray-500 block">Anaesthetist</span>
                <span className="font-medium text-gray-900 mt-0.5 block">{activeSurgery.anaesthetist}</span>
              </div>
              <div className="p-3.5 bg-[#f0f3f8] rounded-xl">
                <span className="text-[10px] text-gray-500 block">Scrub Nurse</span>
                <span className="font-medium text-gray-900 mt-0.5 block">{activeSurgery.scrub_nurse}</span>
              </div>
              <div className="p-3.5 bg-[#f0f3f8] rounded-xl">
                <span className="text-[10px] text-gray-500 block">Scheduled Time</span>
                <span className="font-medium text-gray-900 mt-0.5 block">{activeSurgery.time}</span>
              </div>
            </div>

            {/* Intra-Op Notes */}
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                Intra-Operative Surgical Findings &amp; Technique
              </label>
              <textarea
                rows={4}
                placeholder="Document incision, surgical findings, hemostasis, and closure..."
                value={opNotes}
                onChange={(e) => setOpNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
              />
            </div>

            {/* Actions Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100 text-xs">
              <div className="flex items-center gap-2">
                {onOpenPatientFile && (
                  <button
                    type="button"
                    onClick={() => onOpenPatientFile({ full_name: activeSurgery.patient, mrn: activeSurgery.mrn })}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Patient file</span>
                  </button>
                )}
                {onAssignForward && (
                  <button
                    type="button"
                    onClick={() => onAssignForward({ name: activeSurgery.patient, mrn: activeSurgery.mrn })}
                    className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Forward</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveOpNotes}
                  className="px-4 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-800 rounded-xl transition"
                >
                  Save notes
                </button>
                <button
                  type="button"
                  onClick={handleCompleteSurgery}
                  className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finalize &amp; Transfer to PACU</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: SCHEDULE SURGERY */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Schedule Surgical Procedure</h2>
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSurgery} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AMINA SALUM SAID"
                  value={newSurgeryForm.patient}
                  onChange={(e) => setNewSurgeryForm({ ...newSurgeryForm, patient: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Procedure Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Caesarean Section (Emergency)"
                  value={newSurgeryForm.procedure}
                  onChange={(e) => setNewSurgeryForm({ ...newSurgeryForm, procedure: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Theatre Suite</label>
                  <CustomDropdown
                    value={newSurgeryForm.theatre}
                    onChange={(val) => setNewSurgeryForm({ ...newSurgeryForm, theatre: val })}
                    options={THEATRE_ROOMS.map((r) => ({ value: r.name, label: r.name }))}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Priority</label>
                  <CustomDropdown
                    value={newSurgeryForm.priority}
                    onChange={(val) => setNewSurgeryForm({ ...newSurgeryForm, priority: val })}
                    options={[
                      { value: 'Elective', label: 'Elective' },
                      { value: 'Emergency', label: 'Emergency' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Schedule case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
