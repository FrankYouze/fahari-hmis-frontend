import React, { useState } from 'react';
import {
  Stethoscope,
  Activity,
  Pill,
  FlaskConical,
  FileText,
  Bed,
  CheckCircle2,
  Plus,
  Trash2,
  Search,
  Eye,
  Send
} from 'lucide-react';

const INITIAL_DOCTOR_PATIENTS = [
  { id: 'P002', mrn: '24 05 21', visit_id: 'V-882', full_name: 'AMINA SALUM SAID', age: '28 Years', gender: 'Female', payer_type: 'NHIF', bp: '118/76', temp: '37.1', pulse: '80', spo2: '98%', status: 'In Consultation', chief_complaint: 'Headache and joint pain for 3 days' },
  { id: 'P001', mrn: '10 05 21', visit_id: 'V-881', full_name: 'CLAUDIA KAMILI KOMBE', age: '32 Years', gender: 'Female', payer_type: 'UNINSURED', bp: '120/80', temp: '36.8', pulse: '76', spo2: '99%', status: 'Waiting Doctor', chief_complaint: 'Persistent dry cough and fatigue' },
  { id: 'P003', mrn: '37 05 21', visit_id: 'V-883', full_name: 'RASHID BAKARI OMARI', age: '45 Years', gender: 'Male', payer_type: 'UNINSURED', bp: '142/95', temp: '38.4', pulse: '92', spo2: '96%', status: 'Waiting Doctor', chief_complaint: 'High grade fever with chills and nausea' },
  { id: 'P004', mrn: '41 05 21', visit_id: 'V-884', full_name: 'JOHN MICHAEL MWANGI', age: '55 Years', gender: 'Male', payer_type: 'STRATERGY', bp: '135/85', temp: '36.9', pulse: '72', spo2: '98%', status: 'Waiting Doctor', chief_complaint: 'Routine hypertension follow-up' }
];

export default function DoctorModule({
  patients = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('clinical'); // clinical, diagnosis, prescriptions, orders, admission
  const [doctorPatients, setDoctorPatients] = useState(patients.length > 0 ? patients : INITIAL_DOCTOR_PATIENTS);
  const [selectedPatient, setSelectedPatient] = useState(doctorPatients[0] || null);

  // Clinical Consultation State
  const [notes, setNotes] = useState({
    history: 'Patient reports progressive headache, body weakness, and chills for the past 3 days. No cough or chest pain. No known drug allergies.',
    exam: 'Alert, febrile to touch. Chest clear bilaterally, heart sounds S1+S2 regular. Abdomen soft, non-tender. ENT unremarkable.',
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

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleAddDiagnosis = (e) => {
    e.preventDefault();
    if (!newDiagnosisName) return;
    setDiagnoses([...diagnoses, { code: newDiagnosisCode, name: newDiagnosisName, type: 'Secondary' }]);
    triggerToast(`Added diagnosis: ${newDiagnosisName}`);
    setNewDiagnosisName('');
  };

  const handleAddPrescription = (e) => {
    e.preventDefault();
    if (!newDrug.name) return;
    setPrescriptions([...prescriptions, {
      id: Date.now().toString(),
      drug: newDrug.name,
      dosage: newDrug.dosage || '1 tab twice daily',
      duration: newDrug.duration || '5 days',
      qty: newDrug.qty
    }]);
    setNewDrug({ name: '', dosage: '', duration: '', qty: 10 });
    triggerToast('Prescription added to patient chart.');
  };

  const handleSaveConsultation = () => {
    triggerToast(`Consultation saved for ${selectedPatient.full_name}. Route to Pharmacy or Lab.`);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Doctor OPD Consultation Workbench</h1>
          <p className="text-xs text-gray-500 font-normal">Clinician diagnosis, ICD-10 coding, and electronic prescribing</p>
        </div>

        <button
          onClick={handleSaveConsultation}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Save consultation</span>
        </button>
      </div>

      {/* Main 2-Column Working Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Waiting Queue (Pure White Card, No Border) */}
        <div className="bg-white rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-gray-900">Doctor Queue</span>
            <span className="text-[10px] text-gray-400 font-normal">{doctorPatients.length} waiting</span>
          </div>

          <div className="space-y-2">
            {doctorPatients.map(p => {
              const isSelected = selectedPatient?.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedPatient(p)}
                  className={`p-3 rounded-xl cursor-pointer transition ${
                    isSelected
                      ? 'bg-[#eef4ff] text-[#2a52be]'
                      : 'bg-[#f0f3f8] hover:bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-mono font-medium">{p.mrn}</span>
                    <span className="px-2 py-0.2 rounded-full text-[9px] bg-white/80 font-normal text-gray-600">
                      {p.payer_type}
                    </span>
                  </div>
                  <div className="font-medium text-xs truncate">{p.full_name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">
                    BP: {p.bp} &bull; Temp: {p.temp}°C
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Doctor Workbench */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
          {selectedPatient ? (
            <div>
              {/* Selected Patient Banner with Triage Vitals */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">{selectedPatient.full_name}</h2>
                  <p className="text-xs text-gray-400 font-normal">
                    MRN: <span className="font-mono text-gray-700">{selectedPatient.mrn}</span> &bull; {selectedPatient.age} &bull; {selectedPatient.gender}
                  </p>
                </div>

                {/* Quick Vitals Summary */}
                <div className="flex items-center gap-2 bg-[#f0f3f8] px-3 py-1.5 rounded-xl text-xs text-gray-700">
                  <span>BP: <strong>{selectedPatient.bp}</strong></span>
                  <span>Temp: <strong>{selectedPatient.temp}°C</strong></span>
                  <span>SpO2: <strong>{selectedPatient.spo2 || '98%'}</strong></span>
                </div>
              </div>

              {/* In-Container Sub-tabs: Rectangular Segmented Control */}
              <div className="tab-container my-3 overflow-x-auto w-full">
                {[
                  { id: 'clinical', label: 'Clinical History', icon: FileText },
                  { id: 'diagnosis', label: 'Diagnosis (ICD-10)', icon: Stethoscope },
                  { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
                  { id: 'orders', label: 'Lab & Imaging', icon: FlaskConical },
                  { id: 'admission', label: 'Admit to Ward', icon: Bed }
                ].map(tab => {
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
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: CLINICAL HISTORY */}
              {activeTab === 'clinical' && (
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Chief Complaint & History of Present Illness (HPI)</label>
                    <textarea
                      rows={3}
                      value={notes.history}
                      onChange={(e) => setNotes({ ...notes, history: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Physical Examination Findings</label>
                    <textarea
                      rows={3}
                      value={notes.exam}
                      onChange={(e) => setNotes({ ...notes, exam: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Treatment Plan & Doctor Notes</label>
                    <textarea
                      rows={2}
                      value={notes.plan}
                      onChange={(e) => setNotes({ ...notes, plan: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: DIAGNOSIS (ICD-10) */}
              {activeTab === 'diagnosis' && (
                <div className="space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Recorded ICD-10 Diagnoses</div>
                  
                  <div className="space-y-1.5">
                    {diagnoses.map((d, i) => (
                      <div key={i} className="flex items-center justify-between p-2.5 bg-[#f0f3f8] rounded-xl">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-medium text-[#2a52be] bg-white px-2 py-0.5 rounded text-[11px]">{d.code}</span>
                          <span className="font-medium text-gray-800">{d.name}</span>
                        </div>
                        <span className="text-[10px] text-gray-500 bg-white px-2 py-0.5 rounded-md">{d.type}</span>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddDiagnosis} className="pt-2 border-t border-gray-100 flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="ICD code (e.g. B50.9)"
                      value={newDiagnosisCode}
                      onChange={(e) => setNewDiagnosisCode(e.target.value)}
                      className="w-24 px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-xs font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Diagnosis description..."
                      value={newDiagnosisName}
                      onChange={(e) => setNewDiagnosisName(e.target.value)}
                      className="flex-1 px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-lg text-xs font-medium"
                    >
                      + Add
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 3: PRESCRIPTIONS */}
              {activeTab === 'prescriptions' && (
                <div className="space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Electronic Prescription (Rx)</div>

                  <div className="overflow-x-auto rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                        <tr>
                          <th className="py-2 px-3">Drug / Molecule</th>
                          <th className="py-2 px-3">Dosage Instruction</th>
                          <th className="py-2 px-3">Duration</th>
                          <th className="py-2 px-3">Quantity</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {prescriptions.map(rx => (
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

                  <form onSubmit={handleAddPrescription} className="pt-2 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      placeholder="Drug name (e.g. Amoxicillin 500mg)..."
                      value={newDrug.name}
                      onChange={(e) => setNewDrug({ ...newDrug, name: e.target.value })}
                      className="sm:col-span-2 px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Dose (1 tab 3x daily)"
                      value={newDrug.dosage}
                      onChange={(e) => setNewDrug({ ...newDrug, dosage: e.target.value })}
                      className="px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#2a52be] text-white rounded-xl text-xs font-normal"
                    >
                      + Add Drug
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 4: ORDERS */}
              {activeTab === 'orders' && (
                <div className="space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Diagnostics & Imaging Orders</div>

                  <div className="space-y-1.5">
                    {labOrders.map(ord => (
                      <div key={ord.id} className="flex items-center justify-between p-2.5 bg-[#f0f3f8] rounded-xl">
                        <span className="font-medium text-gray-800">{ord.test}</span>
                        <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full font-normal">
                          {ord.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => {
                        setLabOrders([...labOrders, { id: Date.now().toString(), test: 'Urinalysis (Complete)', status: 'Ordered' }]);
                        triggerToast('Urinalysis test ordered.');
                      }}
                      className="px-3 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-normal"
                    >
                      + Order Urinalysis
                    </button>
                    <button
                      onClick={() => {
                        setLabOrders([...labOrders, { id: Date.now().toString(), test: 'Chest X-Ray PA', status: 'Ordered' }]);
                        triggerToast('Chest X-Ray ordered.');
                      }}
                      className="px-3 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-normal"
                    >
                      + Order Chest X-Ray
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: ADMISSION */}
              {activeTab === 'admission' && (
                <div className="space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Inpatient Admission Order</div>
                  <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Target Ward</label>
                      <select className="w-full px-3 py-2 bg-white rounded-xl border-0 text-xs">
                        <option>Medical Ward (General)</option>
                        <option>Surgical Ward</option>
                        <option>Paediatric Ward</option>
                        <option>ICU / HDU</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Admission Reason</label>
                      <input
                        type="text"
                        placeholder="Severe malaria, close monitoring required"
                        className="w-full px-3 py-2 bg-white rounded-xl border-0 text-xs"
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => triggerToast(`Patient ${selectedPatient.full_name} admitted to Medical Ward.`)}
                    className="px-4 py-2 bg-[#2a52be] text-white rounded-xl text-xs font-normal"
                  >
                    Confirm ward admission
                  </button>
                </div>
              )}

            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              Select a patient from the queue to start consultation.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
