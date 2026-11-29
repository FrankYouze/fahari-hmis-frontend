import React, { useState } from 'react';
import {
  X,
  Activity,
  FileText,
  FlaskConical,
  Pill,
  Stethoscope,
  GitBranch,
  Printer
} from 'lucide-react';

export default function PatientFileDrawer({
  isOpen,
  onClose,
  patient,
  vitals = [],
  medicalHistories = [],
  diagnoses = [],
  services = [],
  prescriptions = [],
  jobFlow = []
}) {
  const [activeTab, setActiveTab] = useState('vitals');

  if (!isOpen || !patient) return null;

  const patientVitals = vitals.filter(v => v.patient_id === patient.id);
  const patientHistories = medicalHistories.filter(h => h.patient_id === patient.id);
  const patientDiagnoses = diagnoses.filter(d => d.patient_id === patient.id);
  const patientServices = services.filter(s => s.patient_id === patient.id);
  const patientPrescriptions = prescriptions.filter(p => p.patient_id === patient.id);

  const tabs = [
    { id: 'vitals', label: 'Vital Signs', icon: Activity, count: patientVitals.length },
    { id: 'history', label: 'Medical History', icon: FileText, count: patientHistories.length },
    { id: 'services', label: 'Services & Lab', icon: FlaskConical, count: patientServices.length },
    { id: 'pharmacy', label: 'Prescriptions', icon: Pill, count: patientPrescriptions.length },
    { id: 'diagnosis', label: 'Diagnoses', icon: Stethoscope, count: patientDiagnoses.length },
    { id: 'job_flow', label: 'Workflow', icon: GitBranch, count: jobFlow.length },
  ];

  const initials = (patient.first_name?.[0] || patient.full_name?.[0] || 'P') + (patient.last_name?.[0] || '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-2 sm:p-4 select-none">
      <div className="w-full max-w-5xl h-[60vh] bg-white rounded-2xl shadow-xl flex flex-col max-h-[92vh] overflow-hidden animate-fade-up">
        
        {/* Top Header Card */}
        <div className="p-4 bg-[#f0f3f8] flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#2a52be] text-white flex items-center justify-center font-semibold text-sm">
              {initials}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                {/* <span className="text-[11px] font-mono font-medium text-gray-500 bg-white px-2 py-0.5 rounded">
                  {patient.mrn}
                </span> */}
                <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
                  {patient.full_name}
                </h2>
                {/* <span className="text-[11px] text-gray-500 font-normal">
                  [ #{patient.visit_id} ]
                </span> */}
              </div>

              <div className="flex items-center space-x-3 text-xs text-gray-500 font-normal mt-1 flex-wrap gap-y-1">
                <span>Gender: <strong className="text-gray-700 font-medium">{patient.gender}</strong></span>
                <span>Age: <strong className="text-gray-700 font-medium">{patient.age}</strong></span>
                <span>Payer: <strong className={patient.payer_type === 'NHIF' ? 'text-emerald-700 font-medium' : 'text-gray-800 font-medium'}>{patient.payer_type}</strong></span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => window.print()}
              className="p-1.5 text-gray-500 hover:text-gray-800 bg-white rounded-lg transition"
              title="Print Patient File"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 bg-white rounded-lg transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Segmented Control */}
        <div className="px-4 py-2 bg-white overflow-x-auto border-b border-gray-100">
          <div className="tab-container">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={isActive ? 'tab-btn-active' : 'tab-btn-inactive'}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-medium ${
                      isActive ? 'bg-[#2a52be] text-white' : 'bg-[#e2e8f0] text-gray-700'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
          {activeTab === 'vitals' && (
            <div className="space-y-3">
              <div className="text-xs font-medium text-gray-900">Recorded Triage Vitals History</div>
              <div className="overflow-x-auto rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                    <tr>
                      <th className="py-2.5 px-3">Date & Time</th>
                      <th className="py-2.5 px-3">BP (mmHg)</th>
                      <th className="py-2.5 px-3">Temp (°C)</th>
                      <th className="py-2.5 px-3">Pulse (bpm)</th>
                      <th className="py-2.5 px-3">Weight</th>
                      <th className="py-2.5 px-3">Recorded By</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-[#f8fafd]">
                      <td className="py-2.5 px-3 font-mono text-gray-600">Today, 08:30 AM</td>
                      <td className="py-2.5 px-3 font-medium text-gray-900">120/80</td>
                      <td className="py-2.5 px-3 text-gray-700">36.8</td>
                      <td className="py-2.5 px-3 text-gray-700">76</td>
                      <td className="py-2.5 px-3 text-gray-700">62 kg</td>
                      <td className="py-2.5 px-3 text-gray-600 font-normal">Sr. Nengepeta Mtawa</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-gray-900">Patient Medical History</div>
              <div className="p-4 bg-[#f0f3f8] rounded-xl text-gray-700 leading-relaxed font-normal">
                No past surgical history. Hypertension diagnosed 2 years ago, on Amlodipine 5mg. Non-smoker, non-alcoholic. No documented drug allergies.
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-gray-900">Laboratory & Diagnostic Services</div>
              <div className="overflow-x-auto rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                    <tr>
                      <th className="py-2.5 px-3">Service Code</th>
                      <th className="py-2.5 px-3">Diagnostic Investigation</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Fee (TZS)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5 px-3 font-mono text-gray-500">LAB-001</td>
                      <td className="py-2.5 px-3 font-medium text-gray-900">Full Blood Picture (FBP)</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-normal">Approved & Verified</td>
                      <td className="py-2.5 px-3 font-mono text-gray-700">15,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pharmacy' && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-gray-900">Prescription Record</div>
              <div className="overflow-x-auto rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                    <tr>
                      <th className="py-2.5 px-3">Medicine</th>
                      <th className="py-2.5 px-3">Dosage</th>
                      <th className="py-2.5 px-3">Qty</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5 px-3 font-medium text-gray-900">Artemether-Lumefantrine 20/120mg</td>
                      <td className="py-2.5 px-3 text-gray-600">4 tabs bd x 3 days</td>
                      <td className="py-2.5 px-3 font-mono">24</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-normal">Dispensed</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'diagnosis' && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-gray-900">Confirmed Diagnoses (ICD-10)</div>
              <div className="p-3 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-mono text-[#2a52be] font-medium mr-2">B54</span>
                  <span className="font-medium text-gray-900">Unspecified malaria</span>
                </div>
                <span className="text-[10px] bg-white px-2.5 py-0.5 rounded-full text-gray-600 font-normal">Primary</span>
              </div>
            </div>
          )}

          {activeTab === 'job_flow' && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-gray-900">Patient Departmental Journey</div>
              <div className="space-y-1.5">
                {[
                  { step: 'Reception Registration', staff: 'Jamaa Maridadi', time: '08:15 AM' },
                  { step: 'Triage & Vital Signs', staff: 'Sr. Nengepeta Mtawa', time: '08:30 AM' },
                  { step: 'Doctor OPD Consultation', staff: 'Dr. Stanslaus Nsemiwe', time: '09:05 AM' },
                  { step: 'Laboratory Diagnostics', staff: 'Ngosha Jamali', time: '09:40 AM' },
                  { step: 'Pharmacy Dispensing', staff: 'Kamongo Kamongo', time: '10:15 AM' }
                ].map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 bg-[#f0f3f8] rounded-xl">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-white text-[#2a52be] flex items-center justify-center font-medium text-[10px]">{i + 1}</span>
                      <span className="font-medium text-gray-800">{f.step}</span>
                    </div>
                    <span className="text-gray-500 font-normal text-[11px]">{f.staff} &bull; {f.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
