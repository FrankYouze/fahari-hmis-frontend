import React, { useState, useMemo } from 'react';
import {
  Scan,
  CheckCircle2,
  FileText,
  Eye,
  Send,
  Camera,
  Plus,
  Search,
  ChevronDown,
  X,
  Clock,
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

const INITIAL_IMAGING = [
  {
    id: 'IMG-001',
    service: 'Chest X-Ray (PA View)',
    modality: 'X-Ray',
    patient: 'CLAUDIA KAMILI KOMBE',
    mrn: '10 05 21',
    visit_id: 'V-881',
    date: '2026-11-28',
    doctor: 'Dr. Stanslaus Nsemiwe',
    payer: 'UNINSURED',
    price: 25000,
    priority: 'Urgent',
    status: 'Pending Review',
    report: ''
  },
  {
    id: 'IMG-002',
    service: 'Abdominal Ultrasound 2D',
    modality: 'Ultrasound',
    patient: 'AMINA SALUM SAID',
    mrn: '24 05 21',
    visit_id: 'V-882',
    date: '2026-11-28',
    doctor: 'Dr. Stanslaus Nsemiwe',
    payer: 'NHIF',
    price: 45000,
    priority: 'Routine',
    status: 'Report Signed',
    report:
      'Liver normal size and echogenicity, no focal lesions. Gallbladder wall thin. Both kidneys normal size. No peritoneal fluid.'
  },
  {
    id: 'IMG-003',
    service: 'Pelvic Ultrasound (Obstetric)',
    modality: 'Ultrasound',
    patient: 'REHEMA JOHN SHAYO',
    mrn: '62 05 21',
    visit_id: 'V-886',
    date: '2026-11-28',
    doctor: 'Dr. Stanslaus Nsemiwe',
    payer: 'NHIF',
    price: 40000,
    priority: 'Routine',
    status: 'Pending Review',
    report: ''
  },
  {
    id: 'IMG-004',
    service: 'C-Spine AP/Lateral X-Ray',
    modality: 'X-Ray',
    patient: 'JOHN MICHAEL MWANGI',
    mrn: '41 05 21',
    visit_id: 'V-884',
    date: '2026-11-28',
    doctor: 'Dr. Floyd Miles',
    payer: 'STRATERGY',
    price: 30000,
    priority: 'STAT',
    status: 'Report Signed',
    report:
      'Vertebral body heights and alignment maintained. No acute traumatic fracture or subluxation.'
  }
];

const INITIAL_MODALITIES = [
  { id: 'MOD-01', code: 'CXR-PA', name: 'Chest X-Ray (PA View)', modality: 'X-Ray', room: 'Digital X-Ray Suite 1', price: 25000, turnaround: '25 mins' },
  { id: 'MOD-02', code: 'US-ABD', name: 'Abdominal Ultrasound 2D', modality: 'Ultrasound', room: 'Ultrasound Bay A', price: 45000, turnaround: '30 mins' },
  { id: 'MOD-03', code: 'US-OB', name: 'Pelvic Ultrasound (Obstetric)', modality: 'Ultrasound', room: 'Ultrasound Bay B', price: 40000, turnaround: '30 mins' },
  { id: 'MOD-04', code: 'XR-CSP', name: 'C-Spine AP/Lateral X-Ray', modality: 'X-Ray', room: 'Digital X-Ray Suite 1', price: 30000, turnaround: '25 mins' },
  { id: 'MOD-05', code: 'CT-BRN', name: 'Brain CT Scan (Non-Contrast)', modality: 'CT Scan', room: 'CT Suite 1', price: 180000, turnaround: '45 mins' }
];

export default function RadiologyModule({
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('queue'); // queue, signed, modalities
  const [imagingList, setImagingList] = useState(INITIAL_IMAGING);
  const [modalities] = useState(INITIAL_MODALITIES);

  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL, Pending Review, Report Signed
  const [modalityFilter, setModalityFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for selected patient/scan
  const [activeScan, setActiveScan] = useState(null);
  const [reportText, setReportText] = useState('');

  // New Order Modal
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({
    patient: '',
    mrn: '',
    service: 'Chest X-Ray (PA View)',
    modality: 'X-Ray',
    doctor: 'Dr. Stanslaus Nsemiwe',
    payer: 'UNINSURED',
    priority: 'Routine'
  });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = imagingList.length;
    const pending = imagingList.filter((s) => s.status === 'Pending Review').length;
    const signed = imagingList.filter((s) => s.status === 'Report Signed').length;
    const modalitiesCount = modalities.length;
    return { total, pending, signed, modalitiesCount };
  }, [imagingList, modalities]);

  const filteredScans = useMemo(() => {
    return imagingList.filter((s) => {
      if (activeTab === 'signed' && s.status !== 'Report Signed') return false;
      if (activeTab === 'queue' && statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (modalityFilter !== 'ALL' && s.modality !== modalityFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          s.patient.toLowerCase().includes(q) ||
          s.mrn.toLowerCase().includes(q) ||
          s.service.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.doctor.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [imagingList, activeTab, statusFilter, modalityFilter, searchQuery]);

  const openScanModal = (scan) => {
    setActiveScan(scan);
    setReportText(scan.report || '');
  };

  const handleSaveReport = (e) => {
    e.preventDefault();
    if (!activeScan || !reportText.trim()) return;
    const updatedScan = { ...activeScan, report: reportText.trim(), status: 'Report Signed' };
    setImagingList((prev) => prev.map((s) => (s.id === activeScan.id ? updatedScan : s)));
    setActiveScan(updatedScan);
    triggerToast(`Radiologist report electronically signed for ${activeScan.patient}`);
  };

  const handleCreateOrder = (e) => {
    e.preventDefault();
    if (!newOrderForm.patient.trim()) return;
    const nextNum = String(imagingList.length + 1).padStart(3, '0');
    const matchedMod = modalities.find((m) => m.name === newOrderForm.service);
    const created = {
      id: `IMG-${nextNum}`,
      service: newOrderForm.service,
      modality: matchedMod?.modality || newOrderForm.modality,
      patient: newOrderForm.patient.trim().toUpperCase(),
      mrn: newOrderForm.mrn.trim() || `${Math.floor(Math.random() * 89 + 10)} 05 21`,
      visit_id: `V-${Math.floor(Math.random() * 900 + 100)}`,
      date: new Date().toISOString().slice(0, 10),
      doctor: newOrderForm.doctor,
      payer: newOrderForm.payer,
      price: matchedMod?.price || 30000,
      priority: newOrderForm.priority,
      status: 'Pending Review',
      report: ''
    };
    setImagingList([created, ...imagingList]);
    setShowNewOrderModal(false);
    setNewOrderForm({
      patient: '',
      mrn: '',
      service: 'Chest X-Ray (PA View)',
      modality: 'X-Ray',
      doctor: 'Dr. Stanslaus Nsemiwe',
      payer: 'UNINSURED',
      priority: 'Routine'
    });
    triggerToast(`Imaging order ${created.id} created for ${created.patient}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Radiology &amp; Medical Imaging</h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Digital X-Ray, diagnostic ultrasound, DICOM PACS imaging, and radiologist reporting
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewOrderModal(true)}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5 transition self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New imaging order</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Scan className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total imaging orders</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Active patient requests</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pending review</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.pending}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Awaiting radiologist report</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Reports signed</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.signed}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Verified and released</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Imaging modalities</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.modalitiesCount}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">X-Ray, Ultrasound, CT</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'queue', label: `Imaging Queue (${imagingList.length})` },
          { id: 'signed', label: `Signed Reports (${kpis.signed})` },
          { id: 'modalities', label: `Modality Setup (${modalities.length})` }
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

      {/* TAB 1 & 2: IMAGING QUEUE / SIGNED REPORTS */}
      {(activeTab === 'queue' || activeTab === 'signed') && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {activeTab === 'queue' && (
                <div className="tab-container">
                  {[
                    { id: 'ALL', label: 'All' },
                    { id: 'Pending Review', label: 'Pending Review' },
                    { id: 'Report Signed', label: 'Report Signed' }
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
                  placeholder="Search patient, MRN, study..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
                />
              </div>

              <CustomDropdown
                value={modalityFilter}
                onChange={setModalityFilter}
                options={[
                  { value: 'ALL', label: 'All Modalities' },
                  { value: 'X-Ray', label: 'X-Ray' },
                  { value: 'Ultrasound', label: 'Ultrasound' },
                  { value: 'CT Scan', label: 'CT Scan' }
                ]}
                className="w-40 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <span className="text-xs text-gray-500">Click any patient row to open DICOM &amp; report actions</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Order ID</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Imaging Study</th>
                  <th className="py-2.5 px-3">Modality</th>
                  <th className="py-2.5 px-3">Referring Clinician</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredScans.map((scan) => (
                  <tr
                    key={scan.id}
                    onClick={() => openScanModal(scan)}
                    className="hover:bg-[#f8fafd] transition cursor-pointer"
                  >
                    <td className="py-2.5 px-3 font-mono text-gray-700">{scan.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{scan.patient}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{scan.mrn}</td>
                    <td className="py-2.5 px-3 text-gray-800">{scan.service}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                        {scan.modality}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{scan.doctor}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          scan.status === 'Report Signed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {scan.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openScanModal(scan);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        {scan.status === 'Report Signed' ? 'View report' : 'Open study'}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredScans.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      No matching imaging orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MODALITY SETUP */}
      {activeTab === 'modalities' && (
        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-md">
            <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
              <tr>
                <th className="py-2.5 px-3">Code</th>
                <th className="py-2.5 px-3">Imaging Study</th>
                <th className="py-2.5 px-3">Modality</th>
                <th className="py-2.5 px-3">Suite / Room</th>
                <th className="py-2.5 px-3">Turnaround</th>
                <th className="py-2.5 px-3 text-right">Fee (TZS)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {modalities.map((m) => (
                <tr key={m.id} className="hover:bg-[#f8fafd] transition">
                  <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{m.code}</td>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{m.name}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#eef4ff] text-[#2a52be]">
                      {m.modality}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-gray-700">{m.room}</td>
                  <td className="py-2.5 px-3 text-gray-600">{m.turnaround}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-gray-800">{m.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* POPUP MODAL: PATIENT IMAGING DETAILS & ACTIONS */}
      {activeScan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activeScan.service}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Order ID {activeScan.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activeScan.status === 'Report Signed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {activeScan.status}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveScan(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Patient & Study Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Patient Name</div>
                <div className="font-semibold text-gray-900 mt-0.5">{activeScan.patient}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                <div className="font-mono text-gray-800 mt-0.5">{activeScan.mrn}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Ordered By</div>
                <div className="text-gray-800 mt-0.5">{activeScan.doctor}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Payer Scheme</div>
                <div className="text-gray-800 mt-0.5">{activeScan.payer}</div>
              </div>
            </div>

            {/* DICOM Viewer Card */}
            <div className="p-6 bg-[#f0f3f8] rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
              <Camera className="w-8 h-8 text-[#2a52be]" />
              <div className="text-xs font-medium text-gray-800">Digital DICOM Radiograph Frame</div>
              <p className="text-[11px] text-gray-500">High-resolution PACS viewer linked with verified calibration</p>
              <button
                type="button"
                onClick={() => triggerToast(`Launching PACS DICOM Viewer for ${activeScan.id}...`)}
                className="mt-1 px-4 py-1.5 bg-white hover:bg-gray-50 text-gray-700 text-xs font-normal rounded-xl"
              >
                Open PACS Viewer
              </button>
            </div>

            {/* Report Form */}
            <form onSubmit={handleSaveReport} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                  Radiologist Descriptive Findings &amp; Impression *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter detailed radiological impression, organ dimensions, and conclusions..."
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  {onOpenPatientFile && (
                    <button
                      type="button"
                      onClick={() => onOpenPatientFile({ full_name: activeScan.patient, mrn: activeScan.mrn })}
                      className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Patient file</span>
                    </button>
                  )}
                  {onAssignForward && (
                    <button
                      type="button"
                      onClick={() => onAssignForward({ name: activeScan.patient, mrn: activeScan.mrn })}
                      className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Forward</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400 hidden sm:inline">
                    Signed by Yekonia Mkude (BSc Radiography)
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sign &amp; Save Report</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NEW IMAGING ORDER */}
      {showNewOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">New Imaging Order</h2>
              <button
                type="button"
                onClick={() => setShowNewOrderModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GRACE PETER MWAMBA"
                  value={newOrderForm.patient}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, patient: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">MRN</label>
                  <input
                    type="text"
                    placeholder="Auto if blank"
                    value={newOrderForm.mrn}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, mrn: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Payer Scheme</label>
                  <CustomDropdown
                    value={newOrderForm.payer}
                    onChange={(val) => setNewOrderForm({ ...newOrderForm, payer: val })}
                    options={[
                      { value: 'UNINSURED', label: 'Uninsured' },
                      { value: 'NHIF', label: 'NHIF' },
                      { value: 'STRATERGY', label: 'Strategy Insurance' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Imaging Study</label>
                <CustomDropdown
                  value={newOrderForm.service}
                  onChange={(val) => setNewOrderForm({ ...newOrderForm, service: val })}
                  options={modalities.map((m) => ({ value: m.name, label: m.name }))}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewOrderModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Create order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
