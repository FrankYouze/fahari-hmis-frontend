import React, { useState, useMemo } from 'react';
import {
  Users,
  FlaskConical,
  Settings2,
  FileText,
  Plus,
  Search,
  CheckCircle2,
  Download,
  Eye,
  Trash2,
  ChevronDown,
  X,
  ClipboardList,
  AlertCircle,
  Edit3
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

const INITIAL_LAB_PATIENTS = [
  {
    id: 1,
    mrn: '4 05 21',
    full_name: 'CLAUDIA KAMILI KOMBE',
    age: '24 Years',
    gender: 'Female',
    phone: '0755297783',
    payer_type: 'UNINSURED',
    consultation_status: 'Consulted',
    clinician: 'Dr. Betty Mushi',
    visit_id: 'V-881',
    lab_status: 'Pending Result'
  },
  {
    id: 2,
    mrn: '9 05 21',
    full_name: 'ABBAS HASSAN MKUDE',
    age: '31 Years',
    gender: 'Male',
    phone: '0754889900',
    payer_type: 'NHIF',
    consultation_status: 'Consulted',
    clinician: 'Dr. Stanslaus Nsemiwe',
    visit_id: 'V-882',
    lab_status: 'Pending Specimen'
  },
  {
    id: 3,
    mrn: '37 05 21',
    full_name: 'RASHID BAKARI OMARI',
    age: '36 Years',
    gender: 'Male',
    phone: '0765112233',
    payer_type: 'UNINSURED',
    consultation_status: 'Consulted',
    clinician: 'Dr. Betty Mushi',
    visit_id: 'V-883',
    lab_status: 'In Analysis'
  },
  {
    id: 4,
    mrn: '3 05 21',
    full_name: 'REHEMA JOHN SHAYO',
    age: '14 Years',
    gender: 'Female',
    phone: '0766112244',
    payer_type: 'NHIF',
    consultation_status: 'Consulted',
    clinician: 'Dr. Stanslaus Nsemiwe',
    visit_id: 'V-884',
    lab_status: 'Pending Specimen'
  },
  {
    id: 5,
    mrn: '24 05 21',
    full_name: 'AMINA SALUM SAID',
    age: '29 Years',
    gender: 'Female',
    phone: '0712445566',
    payer_type: 'UNINSURED',
    consultation_status: 'Unconsulted',
    clinician: 'Direct Walk-in',
    visit_id: 'V-885',
    lab_status: 'Verified'
  },
  {
    id: 6,
    mrn: '41 05 21',
    full_name: 'JOHN MICHAEL MWANGI',
    age: '45 Years',
    gender: 'Male',
    phone: '0784332211',
    payer_type: 'NHIF',
    consultation_status: 'Unconsulted',
    clinician: 'External Referral',
    visit_id: 'V-886',
    lab_status: 'Verified'
  },
  {
    id: 7,
    mrn: '52 05 21',
    full_name: 'NEEMA JOSEPH KESSY',
    age: '27 Years',
    gender: 'Female',
    phone: '0756998877',
    payer_type: 'UNINSURED',
    consultation_status: 'Unconsulted',
    clinician: 'Direct Walk-in',
    visit_id: 'V-887',
    lab_status: 'Pending Specimen'
  }
];

const SPECIMEN_TYPES = [
  'Whole Blood (EDTA)',
  'Serum (Plain/SST)',
  'Urine',
  'Stool',
  'Sputum',
  'Swab',
  'CSF'
];

const CONTAINER_TYPES = [
  'Purple Top EDTA',
  'Red Top Plain',
  'Yellow Top SST',
  'Sterile Universal Container',
  'Culture Swab Tube'
];

const INITIAL_TEST_CATALOG = [
  {
    id: 'TEST-FBP',
    code: 'FBP',
    name: 'Full Blood Picture (FBP)',
    category: 'Hematology',
    specimen_type: 'Whole Blood (EDTA)',
    container: 'Purple Top EDTA',
    price: 15000,
    turnaround: '45 mins',
    parameters: [
      { id: 'p-hb', name: 'Hemoglobin (Hb)', unit: 'g/dL', reference_range: '12.0 - 16.0', type: 'Numeric' },
      { id: 'p-wbc', name: 'WBC Count', unit: 'x10^9/L', reference_range: '4.0 - 11.0', type: 'Numeric' },
      { id: 'p-plt', name: 'Platelets', unit: 'x10^9/L', reference_range: '150 - 400', type: 'Numeric' },
      { id: 'p-hct', name: 'Hematocrit (HCT)', unit: '%', reference_range: '36.0 - 48.0', type: 'Numeric' }
    ]
  },
  {
    id: 'TEST-MPS',
    code: 'MPS',
    name: 'Malaria Parasite (mRDT & Slide)',
    category: 'Parasitology',
    specimen_type: 'Whole Blood (EDTA)',
    container: 'Purple Top EDTA',
    price: 8000,
    turnaround: '30 mins',
    parameters: [
      { id: 'p-mrdt', name: 'mRDT Antigen', unit: 'Qualitative', reference_range: 'Negative', type: 'Qualitative' },
      { id: 'p-tbf', name: 'Thick Blood Film', unit: 'Parasites/uL', reference_range: 'No parasites seen', type: 'Qualitative' },
      { id: 'p-spp', name: 'Species Identified', unit: 'Text', reference_range: 'None', type: 'Qualitative' }
    ]
  },
  {
    id: 'TEST-URI',
    code: 'URI',
    name: 'Urinalysis (Complete Dipstick)',
    category: 'Urinalysis',
    specimen_type: 'Urine',
    container: 'Sterile Universal Container',
    price: 5000,
    turnaround: '20 mins',
    parameters: [
      { id: 'p-app', name: 'Appearance', unit: 'Qualitative', reference_range: 'Clear Yellow', type: 'Qualitative' },
      { id: 'p-ph', name: 'pH', unit: 'pH units', reference_range: '5.0 - 8.0', type: 'Numeric' },
      { id: 'p-pro', name: 'Protein', unit: 'Qualitative', reference_range: 'Negative', type: 'Qualitative' },
      { id: 'p-glu', name: 'Glucose', unit: 'Qualitative', reference_range: 'Negative', type: 'Qualitative' },
      { id: 'p-leu', name: 'Leukocytes', unit: 'Qualitative', reference_range: 'Negative', type: 'Qualitative' }
    ]
  },
  {
    id: 'TEST-RFT',
    code: 'RFT',
    name: 'Serum Creatinine & BUN',
    category: 'Biochemistry',
    specimen_type: 'Serum (Plain/SST)',
    container: 'Red Top Plain',
    price: 18000,
    turnaround: '60 mins',
    parameters: [
      { id: 'p-creat', name: 'Serum Creatinine', unit: 'umol/L', reference_range: '60 - 110', type: 'Numeric' },
      { id: 'p-bun', name: 'Blood Urea Nitrogen (BUN)', unit: 'mmol/L', reference_range: '2.5 - 7.8', type: 'Numeric' }
    ]
  },
  {
    id: 'TEST-LFT',
    code: 'LFT',
    name: 'Liver Function Panel (ALT/AST)',
    category: 'Biochemistry',
    specimen_type: 'Serum (Plain/SST)',
    container: 'Yellow Top SST',
    price: 22000,
    turnaround: '60 mins',
    parameters: [
      { id: 'p-alt', name: 'ALT (SGPT)', unit: 'U/L', reference_range: '7 - 56', type: 'Numeric' },
      { id: 'p-ast', name: 'AST (SGOT)', unit: 'U/L', reference_range: '10 - 40', type: 'Numeric' },
      { id: 'p-bil', name: 'Total Bilirubin', unit: 'umol/L', reference_range: '3.4 - 20.5', type: 'Numeric' }
    ]
  }
];

const INITIAL_LAB_REPORTS = [
  {
    id: 'LAB-001',
    sample_id: 'SMP-2026-001',
    patient_id: 1,
    patient_name: 'CLAUDIA KAMILI KOMBE',
    mrn: '4 05 21',
    age: '24 Years',
    gender: 'Female',
    consultation_status: 'Consulted',
    clinician: 'Dr. Betty Mushi',
    test_id: 'TEST-FBP',
    service_name: 'Full Blood Picture (FBP)',
    specimen_type: 'Whole Blood (EDTA)',
    container: 'Purple Top EDTA',
    priority: 'Urgent',
    collected_at: '2026-11-28 09:15',
    collected_by: 'Ngosha Jamali',
    date: '2026-11-28',
    price: 15000,
    parameter_results: [
      { id: 'p-hb', name: 'Hemoglobin (Hb)', value: '', unit: 'g/dL', reference_range: '12.0 - 16.0', flag: 'Normal' },
      { id: 'p-wbc', name: 'WBC Count', value: '', unit: 'x10^9/L', reference_range: '4.0 - 11.0', flag: 'Normal' },
      { id: 'p-plt', name: 'Platelets', value: '', unit: 'x10^9/L', reference_range: '150 - 400', flag: 'Normal' },
      { id: 'p-hct', name: 'Hematocrit (HCT)', value: '', unit: '%', reference_range: '36.0 - 48.0', flag: 'Normal' }
    ],
    recommendation: '',
    comment: '',
    confirmed: false,
    approved: false,
    is_done: false,
    verified_by: ''
  },
  {
    id: 'LAB-002',
    sample_id: 'SMP-2026-002',
    patient_id: 3,
    patient_name: 'RASHID BAKARI OMARI',
    mrn: '37 05 21',
    age: '36 Years',
    gender: 'Male',
    consultation_status: 'Consulted',
    clinician: 'Dr. Betty Mushi',
    test_id: 'TEST-MPS',
    service_name: 'Malaria Parasite (mRDT & Slide)',
    specimen_type: 'Whole Blood (EDTA)',
    container: 'Purple Top EDTA',
    priority: 'STAT',
    collected_at: '2026-11-28 08:40',
    collected_by: 'Ngosha Jamali',
    date: '2026-11-28',
    price: 8000,
    parameter_results: [
      { id: 'p-mrdt', name: 'mRDT Antigen', value: 'Positive', unit: 'Qualitative', reference_range: 'Negative', flag: 'Abnormal' },
      { id: 'p-tbf', name: 'Thick Blood Film', value: '++ (12,400/uL)', unit: 'Parasites/uL', reference_range: 'No parasites seen', flag: 'High' },
      { id: 'p-spp', name: 'Species Identified', value: 'P. falciparum', unit: 'Text', reference_range: 'None', flag: 'Abnormal' }
    ],
    recommendation: 'Start Artemether-Lumefantrine immediately',
    comment: 'Rings observed on thick blood film',
    confirmed: true,
    approved: false,
    is_done: false,
    verified_by: ''
  },
  {
    id: 'LAB-003',
    sample_id: 'SMP-2026-003',
    patient_id: 5,
    patient_name: 'AMINA SALUM SAID',
    mrn: '24 05 21',
    age: '29 Years',
    gender: 'Female',
    consultation_status: 'Unconsulted',
    clinician: 'Direct Walk-in',
    test_id: 'TEST-URI',
    service_name: 'Urinalysis (Complete Dipstick)',
    specimen_type: 'Urine',
    container: 'Sterile Universal Container',
    priority: 'Routine',
    collected_at: '2026-11-28 08:05',
    collected_by: 'Ngosha Jamali',
    date: '2026-11-28',
    price: 5000,
    parameter_results: [
      { id: 'p-app', name: 'Appearance', value: 'Clear Yellow', unit: 'Qualitative', reference_range: 'Clear Yellow', flag: 'Normal' },
      { id: 'p-ph', name: 'pH', value: '6.0', unit: 'pH units', reference_range: '5.0 - 8.0', flag: 'Normal' },
      { id: 'p-pro', name: 'Protein', value: 'Negative', unit: 'Qualitative', reference_range: 'Negative', flag: 'Normal' },
      { id: 'p-glu', name: 'Glucose', value: 'Negative', unit: 'Qualitative', reference_range: 'Negative', flag: 'Normal' },
      { id: 'p-leu', name: 'Leukocytes', value: 'Negative', unit: 'Qualitative', reference_range: 'Negative', flag: 'Normal' }
    ],
    recommendation: 'No urinary tract infection detected',
    comment: 'Clear yellow specimen processed within 15 minutes',
    confirmed: true,
    approved: true,
    is_done: true,
    verified_by: 'Ngosha Jamali'
  },
  {
    id: 'LAB-004',
    sample_id: 'SMP-2026-004',
    patient_id: 6,
    patient_name: 'JOHN MICHAEL MWANGI',
    mrn: '41 05 21',
    age: '45 Years',
    gender: 'Male',
    consultation_status: 'Unconsulted',
    clinician: 'External Referral',
    test_id: 'TEST-RFT',
    service_name: 'Serum Creatinine & BUN',
    specimen_type: 'Serum (Plain/SST)',
    container: 'Red Top Plain',
    priority: 'Routine',
    collected_at: '2026-11-28 07:45',
    collected_by: 'Ngosha Jamali',
    date: '2026-11-28',
    price: 18000,
    parameter_results: [
      { id: 'p-creat', name: 'Serum Creatinine', value: '84', unit: 'umol/L', reference_range: '60 - 110', flag: 'Normal' },
      { id: 'p-bun', name: 'Blood Urea Nitrogen (BUN)', value: '4.2', unit: 'mmol/L', reference_range: '2.5 - 7.8', flag: 'Normal' }
    ],
    recommendation: 'Renal function within normal limits',
    comment: 'Specimen processed on Mindray BS-240',
    confirmed: true,
    approved: true,
    is_done: true,
    verified_by: 'Ngosha Jamali'
  }
];

function exportLabReportToPdf(report, onToast) {
  const printWindow = window.open('', '_blank', 'width=900,height=750');
  if (!printWindow) {
    if (onToast) onToast('Popup blocked. Please allow popups to export the PDF report.');
    return;
  }

  const rowsHtml = (report.parameter_results || [])
    .map(
      (param) => `
      <tr>
        <td>${param.name}</td>
        <td style="font-weight: 600;">${param.value || '-'}</td>
        <td>${param.unit}</td>
        <td>${param.reference_range}</td>
        <td>${param.flag || 'Normal'}</td>
      </tr>
    `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Lab Report ${report.id} - ${report.patient_name}</title>
        <style>
          @page { size: A4; margin: 16mm; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; margin: 0; padding: 24px; font-size: 13px; line-height: 1.5; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #2a52be; padding-bottom: 14px; margin-bottom: 18px; }
          .hospital-name { font-size: 20px; font-weight: 700; color: #2a52be; margin: 0; }
          .hospital-sub { font-size: 12px; color: #475569; margin: 2px 0 0 0; }
          .report-badge { background: #eef4ff; color: #2a52be; padding: 6px 12px; border-radius: 6px; font-weight: 600; font-size: 12px; }
          .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #f8fafc; padding: 14px; border-radius: 8px; margin-bottom: 18px; }
          .meta-label { font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.04em; }
          .meta-val { font-size: 13px; font-weight: 600; color: #0f172a; }
          h2 { font-size: 15px; margin: 0 0 10px 0; color: #0f172a; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
          th { background: #f1f4f9; color: #334155; text-align: left; padding: 10px 12px; font-size: 12px; font-weight: 600; border-bottom: 1px solid #cbd5e1; }
          td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
          .notes-box { background: #f8fafc; padding: 12px 14px; border-radius: 8px; margin-bottom: 12px; }
          .footer { margin-top: 28px; display: flex; justify-content: space-between; border-top: 1px solid #cbd5e1; padding-top: 14px; font-size: 12px; color: #475569; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <h1 class="hospital-name">Fahari National Hospital</h1>
            <p class="hospital-sub">Health Laboratory Diagnostics Department</p>
            <p class="hospital-sub">Facility Code: 101102077629</p>
          </div>
          <div class="report-badge">LABORATORY REPORT: ${report.id}</div>
        </div>

        <div class="meta-grid">
          <div><div class="meta-label">Patient Name</div><div class="meta-val">${report.patient_name}</div></div>
          <div><div class="meta-label">MRN</div><div class="meta-val">${report.mrn}</div></div>
          <div><div class="meta-label">Age &amp; Gender</div><div class="meta-val">${report.age} / ${report.gender}</div></div>
          <div><div class="meta-label">Sample ID</div><div class="meta-val">${report.sample_id}</div></div>
          <div><div class="meta-label">Specimen Type</div><div class="meta-val">${report.specimen_type}</div></div>
          <div><div class="meta-label">Consultation</div><div class="meta-val">${report.consultation_status} (${report.clinician})</div></div>
          <div><div class="meta-label">Test Ordered</div><div class="meta-val">${report.service_name}</div></div>
          <div><div class="meta-label">Collected At</div><div class="meta-val">${report.collected_at}</div></div>
          <div><div class="meta-label">Report Status</div><div class="meta-val">${report.is_done ? 'Verified & Approved' : 'Preliminary'}</div></div>
        </div>

        <h2>Diagnostic Parameters</h2>
        <table>
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Result</th>
              <th>Unit</th>
              <th>Reference Range</th>
              <th>Flag</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="notes-box">
          <div class="meta-label">Clinical Recommendation</div>
          <div>${report.recommendation || 'No clinical recommendation recorded.'}</div>
        </div>
        <div class="notes-box">
          <div class="meta-label">Technologist Comments</div>
          <div>${report.comment || 'No additional comments.'}</div>
        </div>

        <div class="footer">
          <div>
            <div><strong>Verified By:</strong> ${report.verified_by || 'Pending Signoff'}</div>
            <div><strong>Collected By:</strong> ${report.collected_by || 'Lab Staff'}</div>
          </div>
          <div style="text-align: right;">
            <div><strong>Report Date:</strong> ${report.date}</div>
            <div>Fahari HMIS Electronic Lab Record</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            window.focus();
            window.print();
          };
        </script>
      </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  if (onToast) onToast(`Prepared PDF export for ${report.id} (${report.patient_name})`);
}

export default function LaboratoryModule({
  onOpenPatientFile,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('patients'); // patients, specimen_collection, specimen_setup, lab_reports

  // Core State
  const [patients, setPatients] = useState(INITIAL_LAB_PATIENTS);
  const [testCatalog, setTestCatalog] = useState(INITIAL_TEST_CATALOG);
  const [labReports, setLabReports] = useState(INITIAL_LAB_REPORTS);

  // Patients Tab State
  const [consultationFilter, setConsultationFilter] = useState('ALL'); // ALL, Consulted, Unconsulted
  const [patientSearch, setPatientSearch] = useState('');
  const [payerFilter, setPayerFilter] = useState('ALL');
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [newPatientForm, setNewPatientForm] = useState({
    full_name: '',
    age: '',
    gender: 'Female',
    phone: '',
    payer_type: 'UNINSURED',
    consultation_status: 'Unconsulted',
    clinician: 'Direct Walk-in'
  });

  // Specimen Collection Tab & Modal State
  const [showSpecimenModal, setShowSpecimenModal] = useState(false);
  const [specimenTestSearch, setSpecimenTestSearch] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState(patients[1]?.id || patients[0]?.id || '');
  const [selectedTestIds, setSelectedTestIds] = useState(['TEST-FBP']);
  const [specimenType, setSpecimenType] = useState('Whole Blood (EDTA)');
  const [containerType, setContainerType] = useState('Purple Top EDTA');
  const [sampleIdInput, setSampleIdInput] = useState('SMP-2026-005');
  const [priorityInput, setPriorityInput] = useState('Routine');
  const [collectionNotes, setCollectionNotes] = useState('');

  // Specimen & Test Setup Tab State
  const [setupSearch, setSetupSearch] = useState('');
  const [setupCategoryFilter, setSetupCategoryFilter] = useState('ALL');
  const [showAddTestModal, setShowAddTestModal] = useState(false);
  const [newTestForm, setNewTestForm] = useState({
    code: '',
    name: '',
    category: 'Hematology',
    specimen_type: 'Whole Blood (EDTA)',
    container: 'Purple Top EDTA',
    price: '',
    turnaround: '45 mins'
  });
  const [activeParamTestId, setActiveParamTestId] = useState(null);
  const [newParamForm, setNewParamForm] = useState({
    name: '',
    unit: '',
    reference_range: '',
    type: 'Numeric'
  });

  // Lab Reports & Results Tab State
  const [reportFilter, setReportFilter] = useState('ALL'); // ALL, Pending, Verified
  const [reportSearch, setReportSearch] = useState('');
  const [editingReport, setEditingReport] = useState(null);
  const [viewingReport, setViewingReport] = useState(null);
  const [resultForm, setResultForm] = useState({
    parameter_results: [],
    recommendation: '',
    comment: '',
    confirmed: false,
    approved: false
  });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  // KPI Metrics
  const kpis = useMemo(() => {
    const consultedCount = patients.filter((p) => p.consultation_status === 'Consulted').length;
    const unconsultedCount = patients.filter((p) => p.consultation_status === 'Unconsulted').length;
    const pendingResults = labReports.filter((r) => !r.is_done).length;
    const verifiedReports = labReports.filter((r) => r.is_done).length;
    return { consultedCount, unconsultedCount, pendingResults, verifiedReports };
  }, [patients, labReports]);

  // Filtered Patients
  const filteredPatients = useMemo(() => {
    return patients.filter((p) => {
      if (consultationFilter !== 'ALL' && p.consultation_status !== consultationFilter) return false;
      if (payerFilter !== 'ALL' && p.payer_type !== payerFilter) return false;
      if (patientSearch) {
        const q = patientSearch.toLowerCase();
        return (
          p.full_name.toLowerCase().includes(q) ||
          p.mrn.toLowerCase().includes(q) ||
          p.clinician.toLowerCase().includes(q) ||
          p.phone.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [patients, consultationFilter, payerFilter, patientSearch]);

  // Filtered Tests in Setup
  const filteredTests = useMemo(() => {
    return testCatalog.filter((t) => {
      if (setupCategoryFilter !== 'ALL' && t.category !== setupCategoryFilter) return false;
      if (setupSearch) {
        const q = setupSearch.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q) ||
          t.specimen_type.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [testCatalog, setupCategoryFilter, setupSearch]);

  // Filtered Lab Reports
  const filteredReports = useMemo(() => {
    return labReports.filter((r) => {
      if (reportFilter === 'Pending' && r.is_done) return false;
      if (reportFilter === 'Verified' && !r.is_done) return false;
      if (reportSearch) {
        const q = reportSearch.toLowerCase();
        return (
          r.id.toLowerCase().includes(q) ||
          r.sample_id.toLowerCase().includes(q) ||
          r.patient_name.toLowerCase().includes(q) ||
          r.mrn.toLowerCase().includes(q) ||
          r.service_name.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [labReports, reportFilter, reportSearch]);

  const selectedPatient = patients.find((p) => String(p.id) === String(selectedPatientId)) || null;
  const activeParamTest = testCatalog.find((t) => t.id === activeParamTestId) || null;

  // Handlers: Patients
  const handleCreateLabPatient = (e) => {
    e.preventDefault();
    if (!newPatientForm.full_name.trim()) return;
    const created = {
      id: Date.now(),
      mrn: `${Math.floor(Math.random() * 89 + 10)} 05 21`,
      full_name: newPatientForm.full_name.trim().toUpperCase(),
      age: newPatientForm.age || '30 Years',
      gender: newPatientForm.gender,
      phone: newPatientForm.phone || '0700000000',
      payer_type: newPatientForm.payer_type,
      consultation_status: newPatientForm.consultation_status,
      clinician: newPatientForm.consultation_status === 'Unconsulted' ? 'Direct Walk-in' : (newPatientForm.clinician || 'Dr. Betty Mushi'),
      visit_id: `V-${Math.floor(Math.random() * 900 + 100)}`,
      lab_status: 'Pending Specimen'
    };
    setPatients([created, ...patients]);
    setShowAddPatientModal(false);
    setNewPatientForm({
      full_name: '',
      age: '',
      gender: 'Female',
      phone: '',
      payer_type: 'UNINSURED',
      consultation_status: 'Unconsulted',
      clinician: 'Direct Walk-in'
    });
    triggerToast(`Registered ${created.full_name} for laboratory services`);
  };

  const handleGoToCollectSpecimen = (patient) => {
    setSelectedPatientId(patient.id);
    setShowSpecimenModal(true);
  };

  // Handlers: Specimen Collection
  const toggleTestSelection = (test) => {
    setSelectedTestIds((prev) => {
      const exists = prev.includes(test.id);
      const next = exists ? prev.filter((id) => id !== test.id) : [...prev, test.id];
      if (!exists && test.specimen_type) {
        setSpecimenType(test.specimen_type);
        setContainerType(test.container || 'Purple Top EDTA');
      }
      return next;
    });
  };

  const handleCollectSpecimen = (e) => {
    e.preventDefault();
    if (!selectedPatient) {
      triggerToast('Please select a patient before collecting a specimen.');
      return;
    }
    if (selectedTestIds.length === 0) {
      triggerToast('Please select at least one laboratory test.');
      return;
    }

    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const todayStr = new Date().toISOString().slice(0, 10);

    const createdReports = selectedTestIds.map((testId, index) => {
      const test = testCatalog.find((t) => t.id === testId);
      const nextNum = labReports.length + index + 1;
      const padded = String(nextNum).padStart(3, '0');
      return {
        id: `LAB-${padded}`,
        sample_id: selectedTestIds.length > 1 ? `${sampleIdInput}-${index + 1}` : sampleIdInput,
        patient_id: selectedPatient.id,
        patient_name: selectedPatient.full_name,
        mrn: selectedPatient.mrn,
        age: selectedPatient.age,
        gender: selectedPatient.gender,
        consultation_status: selectedPatient.consultation_status,
        clinician: selectedPatient.clinician,
        test_id: test.id,
        service_name: test.name,
        specimen_type: specimenType,
        container: containerType,
        priority: priorityInput,
        collected_at: nowStr,
        collected_by: 'Ngosha Jamali',
        date: todayStr,
        price: test.price,
        parameter_results: (test.parameters || []).map((param) => ({
          id: param.id,
          name: param.name,
          value: '',
          unit: param.unit,
          reference_range: param.reference_range,
          flag: 'Normal'
        })),
        recommendation: '',
        comment: collectionNotes,
        confirmed: false,
        approved: false,
        is_done: false,
        verified_by: ''
      };
    });

    setLabReports([...createdReports, ...labReports]);
    setPatients((prev) =>
      prev.map((p) => (p.id === selectedPatient.id ? { ...p, lab_status: 'Pending Result' } : p))
    );
    const nextSampleNum = String(labReports.length + createdReports.length + 1).padStart(3, '0');
    setSampleIdInput(`SMP-2026-${nextSampleNum}`);
    setCollectionNotes('');
    setShowSpecimenModal(false);
    triggerToast(`Specimen ${sampleIdInput} collected for ${selectedPatient.full_name}`);
  };

  // Handlers: Specimen & Test Setup
  const handleAddTest = (e) => {
    e.preventDefault();
    if (!newTestForm.name.trim() || !newTestForm.code.trim()) return;
    const created = {
      id: `TEST-${newTestForm.code.trim().toUpperCase()}-${Date.now()}`,
      code: newTestForm.code.trim().toUpperCase(),
      name: newTestForm.name.trim(),
      category: newTestForm.category,
      specimen_type: newTestForm.specimen_type,
      container: newTestForm.container,
      price: Number(newTestForm.price) || 10000,
      turnaround: newTestForm.turnaround || '45 mins',
      parameters: []
    };
    setTestCatalog([created, ...testCatalog]);
    setShowAddTestModal(false);
    setActiveParamTestId(created.id);
    setNewTestForm({
      code: '',
      name: '',
      category: 'Hematology',
      specimen_type: 'Whole Blood (EDTA)',
      container: 'Purple Top EDTA',
      price: '',
      turnaround: '45 mins'
    });
    triggerToast(`Added test "${created.name}". Now specify its parameters.`);
  };

  const handleDeleteTest = (testId) => {
    setTestCatalog((prev) => prev.filter((t) => t.id !== testId));
    if (activeParamTestId === testId) setActiveParamTestId(null);
    triggerToast('Test removed from laboratory catalog.');
  };

  const handleAddParameter = (e) => {
    e.preventDefault();
    if (!activeParamTest || !newParamForm.name.trim()) return;
    const param = {
      id: `p-${Date.now()}`,
      name: newParamForm.name.trim(),
      unit: newParamForm.unit.trim() || 'Qualitative',
      reference_range: newParamForm.reference_range.trim() || 'Normal',
      type: newParamForm.type
    };
    setTestCatalog((prev) =>
      prev.map((t) =>
        t.id === activeParamTest.id ? { ...t, parameters: [...t.parameters, param] } : t
      )
    );
    setNewParamForm({ name: '', unit: '', reference_range: '', type: 'Numeric' });
    triggerToast(`Parameter "${param.name}" added to ${activeParamTest.code}`);
  };

  const handleRemoveParameter = (testId, paramId) => {
    setTestCatalog((prev) =>
      prev.map((t) =>
        t.id === testId ? { ...t, parameters: t.parameters.filter((p) => p.id !== paramId) } : t
      )
    );
  };

  // Handlers: Lab Reports & Result Entry
  const openResultEditor = (report) => {
    setEditingReport(report);
    setResultForm({
      parameter_results: (report.parameter_results || []).map((p) => ({ ...p })),
      recommendation: report.recommendation || '',
      comment: report.comment || '',
      confirmed: report.confirmed || false,
      approved: report.approved || false
    });
  };

  const handleParameterValueChange = (paramId, field, newValue) => {
    setResultForm((prev) => ({
      ...prev,
      parameter_results: prev.parameter_results.map((p) => {
        if (p.id !== paramId) return p;
        const updated = { ...p, [field]: newValue };
        // Auto-flag numeric ranges when value changes
        if (field === 'value' && p.reference_range && p.reference_range.includes('-')) {
          const parts = p.reference_range.split('-').map((s) => parseFloat(s.trim()));
          const numVal = parseFloat(newValue);
          if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1]) && !Number.isNaN(numVal)) {
            if (numVal < parts[0]) updated.flag = 'Low';
            else if (numVal > parts[1]) updated.flag = 'High';
            else updated.flag = 'Normal';
          }
        }
        return updated;
      })
    }));
  };

  const handleSaveResults = (e) => {
    e.preventDefault();
    if (!editingReport) return;
    if (!resultForm.confirmed || !resultForm.approved) {
      triggerToast('Please check both Confirm and Approve boxes to verify the report.');
      return;
    }

    const updatedReport = {
      ...editingReport,
      parameter_results: resultForm.parameter_results,
      recommendation: resultForm.recommendation,
      comment: resultForm.comment,
      confirmed: true,
      approved: true,
      is_done: true,
      verified_by: 'Ngosha Jamali'
    };

    setLabReports((prev) => prev.map((r) => (r.id === editingReport.id ? updatedReport : r)));
    setPatients((prev) =>
      prev.map((p) => (p.id === editingReport.patient_id ? { ...p, lab_status: 'Verified' } : p))
    );
    setEditingReport(null);
    setViewingReport(updatedReport);
    triggerToast(`Lab report ${updatedReport.id} verified and ready for PDF export.`);
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Health Laboratory</h1>
          <p className="text-xs text-gray-500 font-normal">
            Manage patient queues, specimen collection, test parameters, and verified lab reports
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSpecimenModal(true)}
            className="px-3.5 py-1.5 bg-white hover:bg-gray-50 text-gray-700 text-xs font-normal rounded-xl flex items-center gap-1.5 transition"
          >
            <FlaskConical className="w-3.5 h-3.5 text-[#2a52be]" />
            <span>Collect specimen</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddPatientModal(true)}
            className="px-3.5 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Register patient</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Users className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Consulted patients</span>
          </div>
          <div className="mt-3">
            <div className="text-xl font-semibold text-gray-900">{kpis.consultedCount}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-0.5">Referred from OPD clinicians</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <ClipboardList className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Unconsulted patients</span>
          </div>
          <div className="mt-3">
            <div className="text-xl font-semibold text-gray-900">{kpis.unconsultedCount}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-0.5">Direct walk-in and external</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <FlaskConical className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pending results</span>
          </div>
          <div className="mt-3">
            <div className="text-xl font-semibold text-gray-900">{kpis.pendingResults}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-0.5">Awaiting analysis or signoff</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Verified reports</span>
          </div>
          <div className="mt-3">
            <div className="text-xl font-semibold text-gray-900">{kpis.verifiedReports}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-0.5">Ready for PDF export</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'patients', label: `Patients (${patients.length})` },
          { id: 'specimen_collection', label: 'Specimen Collection' },
          { id: 'specimen_setup', label: `Specimen & Test Setup (${testCatalog.length})` },
          { id: 'lab_reports', label: `Lab Reports & PDF (${labReports.length})` }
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

      {/* TAB 1: PATIENTS (CONSULTED & UNCONSULTED) */}
      {activeTab === 'patients' && (
        <div className="space-y-3">
          <div className="bg-white p-1.5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="tab-container">
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'Consulted', label: 'Consulted' },
                  { id: 'Unconsulted', label: 'Unconsulted' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setConsultationFilter(opt.id)}
                    className={consultationFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search patient, MRN, clinician..."
                  value={patientSearch}
                  onChange={(e) => setPatientSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-56 sm:w-64"
                />
              </div>

              <CustomDropdown
                value={payerFilter}
                onChange={setPayerFilter}
                options={[
                  { value: 'ALL', label: 'All Payers' },
                  { value: 'UNINSURED', label: 'Uninsured' },
                  { value: 'NHIF', label: 'NHIF' }
                ]}
                className="w-36 px-2.5 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAddPatientModal(true)}
              className="px-3 py-1.5 bg-[#2a52be] text-white text-xs font-normal rounded-xl hover:bg-[#2345a3] flex items-center gap-1 self-start lg:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add patient</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">MRN</th>
                  <th className="py-2.5 px-3">Consultation</th>
                  <th className="py-2.5 px-3">Clinician / Source</th>
                  <th className="py-2.5 px-3">Payer</th>
                  <th className="py-2.5 px-3 text-center">Lab Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-medium text-gray-900">{p.full_name}</td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">{p.mrn}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          p.consultation_status === 'Consulted'
                            ? 'bg-[#eef4ff] text-[#2a52be]'
                            : 'bg-[#f0f3f8] text-gray-700'
                        }`}
                      >
                        {p.consultation_status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{p.clinician}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                        {p.payer_type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          p.lab_status === 'Verified'
                            ? 'bg-emerald-50 text-emerald-700'
                            : p.lab_status === 'In Analysis'
                              ? 'bg-[#eef4ff] text-[#2a52be]'
                              : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {p.lab_status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleGoToCollectSpecimen(p)}
                          className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                        >
                          Collect specimen
                        </button>
                        {onOpenPatientFile && (
                          <button
                            type="button"
                            onClick={() => onOpenPatientFile(p)}
                            className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-[11px] font-normal rounded-lg transition"
                          >
                            File
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400">
                      No matching patients found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: SPECIMEN COLLECTION */}
      {activeTab === 'specimen_collection' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Collected Specimens Queue</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Track collected samples or open the specimen collection dialog for a patient
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowSpecimenModal(true)}
              className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5 transition self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Collect specimen</span>
            </button>
          </div>

          {/* Collected Specimens Queue Table */}
          <div className="bg-white rounded-2xl overflow-x-auto">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-900">Collected Specimens Queue</span>
              <span className="text-[11px] text-gray-500">{labReports.length} samples</span>
            </div>
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Sample ID</th>
                  <th className="py-2.5 px-3">Patient</th>
                  <th className="py-2.5 px-3">Specimen</th>
                  <th className="py-2.5 px-3">Test</th>
                  <th className="py-2.5 px-3">Priority</th>
                  <th className="py-2.5 px-3">Collected At</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {labReports.map((r) => (
                  <tr key={r.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-mono text-gray-800">{r.sample_id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{r.patient_name}</td>
                    <td className="py-2.5 px-3 text-gray-700">{r.specimen_type}</td>
                    <td className="py-2.5 px-3 text-gray-700">{r.service_name}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          r.priority === 'STAT'
                            ? 'bg-rose-50 text-rose-700'
                            : r.priority === 'Urgent'
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-[#f0f3f8] text-gray-700'
                        }`}
                      >
                        {r.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">{r.collected_at}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          r.is_done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {r.is_done ? 'Verified' : 'Pending Result'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('lab_reports');
                          openResultEditor(r);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        {r.is_done ? 'Edit result' : 'Enter result'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: SPECIMEN & TEST SETUP */}
      {activeTab === 'specimen_setup' && (
        <div className="space-y-4">
          <div className="bg-white p-3 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Filter tests by name, code, specimen..."
                  value={setupSearch}
                  onChange={(e) => setSetupSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-56 sm:w-64"
                />
              </div>

              <CustomDropdown
                value={setupCategoryFilter}
                onChange={setSetupCategoryFilter}
                options={[
                  { value: 'ALL', label: 'All Categories' },
                  { value: 'Hematology', label: 'Hematology' },
                  { value: 'Biochemistry', label: 'Biochemistry' },
                  { value: 'Parasitology', label: 'Parasitology' },
                  { value: 'Urinalysis', label: 'Urinalysis' },
                  { value: 'Microbiology', label: 'Microbiology' }
                ]}
                className="w-40 px-2.5 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAddTestModal(true)}
              className="px-3 py-1.5 bg-[#2a52be] text-white text-xs font-normal rounded-xl hover:bg-[#2345a3] flex items-center gap-1 self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add lab test</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Code</th>
                  <th className="py-2.5 px-3">Test Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Specimen Type</th>
                  <th className="py-2.5 px-3 text-center">Parameters</th>
                  <th className="py-2.5 px-3">Price (TZS)</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredTests.map((t) => (
                  <tr key={t.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{t.code}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{t.name}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                        {t.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{t.specimen_type}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#eef4ff] text-[#2a52be]">
                        {t.parameters.length} parameters
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-gray-700">{t.price.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveParamTestId(t.id)}
                          className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                        >
                          Parameters
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTest(t.id)}
                          className="p-1.5 bg-[#f0f3f8] hover:bg-rose-50 hover:text-rose-600 text-gray-500 rounded-lg transition"
                          title="Delete test"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Parameter Configuration Panel */}
          {activeParamTest && (
            <div className="bg-white rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    Parameters for {activeParamTest.name} ({activeParamTest.code})
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    Define measurable analytes, units, and normal reference ranges
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveParamTestId(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddParameter} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-end">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Parameter Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hemoglobin (Hb)"
                    value={newParamForm.name}
                    onChange={(e) => setNewParamForm({ ...newParamForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Unit</label>
                  <input
                    type="text"
                    placeholder="e.g. g/dL"
                    value={newParamForm.unit}
                    onChange={(e) => setNewParamForm({ ...newParamForm, unit: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Reference Range</label>
                  <input
                    type="text"
                    placeholder="e.g. 12.0 - 16.0"
                    value={newParamForm.reference_range}
                    onChange={(e) => setNewParamForm({ ...newParamForm, reference_range: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full px-3 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add parameter</span>
                  </button>
                </div>
              </form>

              <div className="bg-white rounded-2xl overflow-x-auto">
                <table className="w-full text-left text-md">
                  <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                    <tr>
                      <th className="py-2.5 px-3">Parameter Name</th>
                      <th className="py-2.5 px-3">Unit</th>
                      <th className="py-2.5 px-3">Reference Range</th>
                      <th className="py-2.5 px-3">Input Type</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {activeParamTest.parameters.map((param) => (
                      <tr key={param.id} className="hover:bg-[#f8fafd] transition">
                        <td className="py-2.5 px-3 font-medium text-gray-900">{param.name}</td>
                        <td className="py-2.5 px-3 text-gray-700">{param.unit}</td>
                        <td className="py-2.5 px-3 font-mono text-gray-700">{param.reference_range}</td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                            {param.type}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveParameter(activeParamTest.id, param.id)}
                            className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-rose-50 hover:text-rose-600 text-gray-700 text-[11px] font-normal rounded-lg transition"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {activeParamTest.parameters.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-gray-400">
                          No parameters configured yet. Add a parameter above.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: LAB REPORTS & PDF EXPORT */}
      {activeTab === 'lab_reports' && (
        <div className="space-y-3">
          <div className="bg-white p-3 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="tab-container">
                {[
                  { id: 'ALL', label: 'All Reports' },
                  { id: 'Pending', label: 'Pending Results' },
                  { id: 'Verified', label: 'Verified' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setReportFilter(opt.id)}
                    className={reportFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search report ID, sample, patient..."
                  value={reportSearch}
                  onChange={(e) => setReportSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-56 sm:w-64"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Report ID</th>
                  <th className="py-2.5 px-3">Sample ID</th>
                  <th className="py-2.5 px-3">Patient</th>
                  <th className="py-2.5 px-3">Test Name</th>
                  <th className="py-2.5 px-3">Specimen</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredReports.map((r) => (
                  <tr key={r.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-900">{r.id}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{r.sample_id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{r.patient_name}</td>
                    <td className="py-2.5 px-3 text-gray-700">{r.service_name}</td>
                    <td className="py-2.5 px-3 text-gray-600">{r.specimen_type}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{r.date}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          r.is_done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {r.is_done ? 'Verified' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openResultEditor(r)}
                          className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition inline-flex items-center gap-1"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>{r.is_done ? 'Edit' : 'Results'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewingReport(r)}
                          className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-[11px] font-normal rounded-lg transition inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => exportLabReportToPdf(r, triggerToast)}
                          className="px-2.5 py-1 bg-[#eef4ff] hover:bg-[#2a52be] hover:text-white text-[#2a52be] text-[11px] font-normal rounded-lg transition inline-flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          <span>PDF</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredReports.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-gray-400">
                      No matching lab reports found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL: REGISTER LAB PATIENT */}
      {showAddPatientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Register Laboratory Patient</h2>
              <button
                type="button"
                onClick={() => setShowAddPatientModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLabPatient} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Full Patient Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GRACE PETER MWAMBA"
                  value={newPatientForm.full_name}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, full_name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Age</label>
                  <input
                    type="text"
                    placeholder="e.g. 28 Years"
                    value={newPatientForm.age}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, age: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Gender</label>
                  <CustomDropdown
                    value={newPatientForm.gender}
                    onChange={(val) => setNewPatientForm({ ...newPatientForm, gender: val })}
                    options={[
                      { value: 'Female', label: 'Female' },
                      { value: 'Male', label: 'Male' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Phone Number</label>
                  <input
                    type="text"
                    placeholder="07XXXXXXXX"
                    value={newPatientForm.phone}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Payer Scheme</label>
                  <CustomDropdown
                    value={newPatientForm.payer_type}
                    onChange={(val) => setNewPatientForm({ ...newPatientForm, payer_type: val })}
                    options={[
                      { value: 'UNINSURED', label: 'Uninsured' },
                      { value: 'NHIF', label: 'NHIF' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Consultation Status</label>
                <CustomDropdown
                  value={newPatientForm.consultation_status}
                  onChange={(val) => setNewPatientForm({ ...newPatientForm, consultation_status: val })}
                  options={[
                    { value: 'Unconsulted', label: 'Unconsulted (Direct Walk-in)' },
                    { value: 'Consulted', label: 'Consulted (Clinician Referral)' }
                  ]}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPatientModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Register patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD LAB TEST */}
      {showAddTestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Add Laboratory Test</h2>
              <button
                type="button"
                onClick={() => setShowAddTestModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddTest} className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Test Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. HBA1C"
                    value={newTestForm.code}
                    onChange={(e) => setNewTestForm({ ...newTestForm, code: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Test Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Glycated Hemoglobin (HbA1c)"
                    value={newTestForm.name}
                    onChange={(e) => setNewTestForm({ ...newTestForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Category</label>
                  <CustomDropdown
                    value={newTestForm.category}
                    onChange={(val) => setNewTestForm({ ...newTestForm, category: val })}
                    options={[
                      { value: 'Hematology', label: 'Hematology' },
                      { value: 'Biochemistry', label: 'Biochemistry' },
                      { value: 'Parasitology', label: 'Parasitology' },
                      { value: 'Urinalysis', label: 'Urinalysis' },
                      { value: 'Microbiology', label: 'Microbiology' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Specimen Type</label>
                  <CustomDropdown
                    value={newTestForm.specimen_type}
                    onChange={(val) => setNewTestForm({ ...newTestForm, specimen_type: val })}
                    options={SPECIMEN_TYPES.map((s) => ({ value: s, label: s }))}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Price (TZS)</label>
                  <input
                    type="number"
                    placeholder="15000"
                    value={newTestForm.price}
                    onChange={(e) => setNewTestForm({ ...newTestForm, price: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Turnaround Time</label>
                  <input
                    type="text"
                    placeholder="45 mins"
                    value={newTestForm.turnaround}
                    onChange={(e) => setNewTestForm({ ...newTestForm, turnaround: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddTestModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Save &amp; set parameters
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: WIDE SPECIMEN COLLECTION */}
      {showSpecimenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-5xl p-6 space-y-5 overflow-y-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-base font-semibold text-gray-900">Collect Patient Specimen</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Select a patient, choose diagnostic tests, and log sample collection details
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-64 sm:w-72">
                  <CustomDropdown
                    value={selectedPatientId}
                    onChange={(val) => setSelectedPatientId(val)}
                    options={patients.map((p) => ({
                      value: p.id,
                      label: `${p.full_name} (${p.mrn})`
                    }))}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowSpecimenModal(false)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {selectedPatient && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl">
                <div>
                  <div className="text-[10px] text-gray-500 uppercase">Patient Name</div>
                  <div className="text-xs font-semibold text-gray-900 mt-0.5">{selectedPatient.full_name}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                  <div className="text-xs font-mono text-gray-800 mt-0.5">{selectedPatient.mrn}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase">Consultation Status</div>
                  <div className="text-xs font-medium text-[#2a52be] mt-0.5">{selectedPatient.consultation_status}</div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase">Payer Scheme</div>
                  <div className="text-xs font-medium text-gray-800 mt-0.5">{selectedPatient.payer_type}</div>
                </div>
              </div>
            )}

            <form onSubmit={handleCollectSpecimen} className="space-y-5">
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-900">
                      Select Laboratory Tests ({selectedTestIds.length} selected)
                    </label>
                    <p className="text-[11px] text-gray-500">
                      Search and select tests configured in Specimen &amp; Test Setup
                    </p>
                  </div>
                  <div className="relative w-full sm:w-72">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search lab tests by name, code, specimen..."
                      value={specimenTestSearch}
                      onChange={(e) => setSpecimenTestSearch(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl overflow-x-auto max-h-60 overflow-y-auto">
                  <table className="w-full text-left text-md">
                    <thead className="bg-[#f0f3f8] text-gray-700 font-medium sticky top-0 z-10">
                      <tr>
                        <th className="py-2.5 px-3 w-10 text-center">Select</th>
                        <th className="py-2.5 px-3">Code</th>
                        <th className="py-2.5 px-3">Test Name</th>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Specimen Type</th>
                        <th className="py-2.5 px-3 text-right">Price (TZS)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {testCatalog
                        .filter((t) => {
                          if (!specimenTestSearch) return true;
                          const q = specimenTestSearch.toLowerCase();
                          return (
                            t.name.toLowerCase().includes(q) ||
                            t.code.toLowerCase().includes(q) ||
                            t.category.toLowerCase().includes(q) ||
                            t.specimen_type.toLowerCase().includes(q)
                          );
                        })
                        .map((test) => {
                          const checked = selectedTestIds.includes(test.id);
                          return (
                            <tr
                              key={test.id}
                              onClick={() => toggleTestSelection(test)}
                              className={`cursor-pointer transition ${
                                checked ? 'bg-[#eef4ff]/60' : 'hover:bg-[#f8fafd]'
                              }`}
                            >
                              <td className="py-2.5 px-3 text-center">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => {}}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleTestSelection(test);
                                  }}
                                  className="rounded text-[#2a52be]"
                                />
                              </td>
                              <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{test.code}</td>
                              <td className="py-2.5 px-3 font-medium text-gray-900">{test.name}</td>
                              <td className="py-2.5 px-3">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                                  {test.category}
                                </span>
                              </td>
                              <td className="py-2.5 px-3 text-gray-700">{test.specimen_type}</td>
                              <td className="py-2.5 px-3 text-right font-mono text-gray-800">
                                {test.price.toLocaleString()}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Specimen Type</label>
                  <CustomDropdown
                    value={specimenType}
                    onChange={setSpecimenType}
                    options={SPECIMEN_TYPES.map((s) => ({ value: s, label: s }))}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Container / Tube</label>
                  <CustomDropdown
                    value={containerType}
                    onChange={setContainerType}
                    options={CONTAINER_TYPES.map((c) => ({ value: c, label: c }))}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Sample ID / Barcode</label>
                  <input
                    type="text"
                    required
                    value={sampleIdInput}
                    onChange={(e) => setSampleIdInput(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Priority</label>
                  <CustomDropdown
                    value={priorityInput}
                    onChange={setPriorityInput}
                    options={[
                      { value: 'Routine', label: 'Routine' },
                      { value: 'Urgent', label: 'Urgent' },
                      { value: 'STAT', label: 'STAT (Immediate)' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1.5">Collection Notes</label>
                <input
                  type="text"
                  placeholder="Optional fasting status, collection site, or handling instructions..."
                  value={collectionNotes}
                  onChange={(e) => setCollectionNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowSpecimenModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm specimen collection</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ENTER & VERIFY RESULTS */}
      {editingReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-sm font-semibold text-gray-900">
                  Enter Results: {editingReport.service_name}
                </h2>
                <p className="text-[11px] text-gray-500">
                  Report {editingReport.id} for {editingReport.patient_name} (MRN {editingReport.mrn})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingReport(null)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveResults} className="space-y-4 text-xs">
              <div className="bg-white rounded-2xl overflow-visible">
                <table className="w-full text-left text-md">
                  <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                    <tr>
                      <th className="py-2.5 px-3">Parameter</th>
                      <th className="py-2.5 px-3">Result Value</th>
                      <th className="py-2.5 px-3">Unit</th>
                      <th className="py-2.5 px-3">Reference Range</th>
                      <th className="py-2.5 px-3">Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {resultForm.parameter_results.map((param) => (
                      <tr key={param.id}>
                        <td className="py-2.5 px-3 font-medium text-gray-900">{param.name}</td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            required
                            placeholder="Enter value..."
                            value={param.value}
                            onChange={(e) => handleParameterValueChange(param.id, 'value', e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-[#f0f3f8] rounded-lg border-0 text-xs"
                          />
                        </td>
                        <td className="py-2.5 px-3 text-gray-600">{param.unit}</td>
                        <td className="py-2.5 px-3 font-mono text-gray-600">{param.reference_range}</td>
                        <td className="py-2.5 px-3">
                          <CustomDropdown
                            value={param.flag}
                            onChange={(val) => handleParameterValueChange(param.id, 'flag', val)}
                            options={[
                              { value: 'Normal', label: 'Normal' },
                              { value: 'High', label: 'High' },
                              { value: 'Low', label: 'Low' },
                              { value: 'Abnormal', label: 'Abnormal' }
                            ]}
                            className="w-28 px-2.5 py-1.5 bg-[#f0f3f8] rounded-lg text-xs text-gray-800 border-0 outline-none"
                            menuClassName="right-0"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Clinical Recommendation</label>
                  <input
                    type="text"
                    placeholder="e.g. Clinical correlation suggested..."
                    value={resultForm.recommendation}
                    onChange={(e) => setResultForm({ ...resultForm, recommendation: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Technologist Comments</label>
                  <input
                    type="text"
                    placeholder="Calibration valid, specimen volume adequate..."
                    value={resultForm.comment}
                    onChange={(e) => setResultForm({ ...resultForm, comment: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
              </div>

              <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
                <div className="text-[11px] font-medium text-gray-700">Dual Verification Signoff</div>
                <label className="flex items-center space-x-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={resultForm.confirmed}
                    onChange={(e) => setResultForm({ ...resultForm, confirmed: e.target.checked })}
                    className="rounded text-[#2a52be]"
                  />
                  <span>Confirmed findings against instrument calibration</span>
                </label>
                <label className="flex items-center space-x-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={resultForm.approved}
                    onChange={(e) => setResultForm({ ...resultForm, approved: e.target.checked })}
                    className="rounded text-[#2a52be]"
                  />
                  <span>Approved and electronically signed for clinician review</span>
                </label>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingReport(null)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify &amp; save report</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: LAB REPORT VIEW & PDF EXPORT */}
      {viewingReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-4 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100">
              <div>
                <div className="text-xs font-semibold text-[#2a52be] uppercase tracking-wide">
                  Fahari National Hospital
                </div>
                <h2 className="text-base font-semibold text-gray-900 mt-0.5">
                  Laboratory Diagnostic Report
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportLabReportToPdf(viewingReport, triggerToast)}
                  className="px-3.5 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewingReport(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Patient Name</div>
                <div className="font-semibold text-gray-900 mt-0.5">{viewingReport.patient_name}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">MRN</div>
                <div className="font-mono text-gray-800 mt-0.5">{viewingReport.mrn}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Sample ID</div>
                <div className="font-mono text-gray-800 mt-0.5">{viewingReport.sample_id}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Specimen</div>
                <div className="text-gray-800 mt-0.5">{viewingReport.specimen_type}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Test Ordered</div>
                <div className="font-medium text-gray-900 mt-0.5">{viewingReport.service_name}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Consultation</div>
                <div className="text-gray-800 mt-0.5">{viewingReport.consultation_status}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Collected At</div>
                <div className="font-mono text-gray-800 mt-0.5">{viewingReport.collected_at}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Status</div>
                <div className="mt-0.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      viewingReport.is_done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {viewingReport.is_done ? 'Verified & Approved' : 'Preliminary'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-md">
                <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                  <tr>
                    <th className="py-2.5 px-3">Parameter</th>
                    <th className="py-2.5 px-3">Result</th>
                    <th className="py-2.5 px-3">Unit</th>
                    <th className="py-2.5 px-3">Reference Range</th>
                    <th className="py-2.5 px-3 text-center">Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {(viewingReport.parameter_results || []).map((param) => (
                    <tr key={param.id} className="hover:bg-[#f8fafd] transition">
                      <td className="py-2.5 px-3 font-medium text-gray-900">{param.name}</td>
                      <td className="py-2.5 px-3 font-semibold text-gray-900">{param.value || '-'}</td>
                      <td className="py-2.5 px-3 text-gray-600">{param.unit}</td>
                      <td className="py-2.5 px-3 font-mono text-gray-600">{param.reference_range}</td>
                      <td className="py-2.5 px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                            param.flag === 'Normal'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {param.flag}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#f0f3f8] rounded-xl">
                <div className="text-[10px] text-gray-500 uppercase mb-1">Clinical Recommendation</div>
                <div className="text-gray-800">{viewingReport.recommendation || 'None recorded'}</div>
              </div>
              <div className="p-3 bg-[#f0f3f8] rounded-xl">
                <div className="text-[10px] text-gray-500 uppercase mb-1">Verified By</div>
                <div className="text-gray-800">{viewingReport.verified_by || 'Pending signoff'}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
