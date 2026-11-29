import React, { useState } from 'react';
import {
  Activity,
  Bandage,
  Syringe,
  Baby,
  Bed,
  Eye,
  Send,
  CheckCircle2,
  Plus
} from 'lucide-react';

const INITIAL_NURSE_PATIENTS = [
  { id: 'P001', mrn: '10 05 21', visit_id: 'V-881', full_name: 'CLAUDIA KAMILI KOMBE', age: '32 Years', gender: 'Female', payer_type: 'UNINSURED', priority: 'Normal', bp: '120/80', temp: '36.8', pulse: '76', status: 'Waiting Vitals' },
  { id: 'P002', mrn: '24 05 21', visit_id: 'V-882', full_name: 'AMINA SALUM SAID', age: '28 Years', gender: 'Female', payer_type: 'NHIF', priority: 'Normal', bp: '118/76', temp: '37.1', pulse: '80', status: 'In Triage' },
  { id: 'P003', mrn: '37 05 21', visit_id: 'V-883', full_name: 'RASHID BAKARI OMARI', age: '45 Years', gender: 'Male', payer_type: 'UNINSURED', priority: 'Urgent', bp: '142/95', temp: '38.4', pulse: '92', status: 'High Fever' },
  { id: 'P006', mrn: '62 05 21', visit_id: 'V-886', full_name: 'REHEMA JOHN SHAYO', age: '38 Years', gender: 'Female', payer_type: 'NHIF', priority: 'Normal', bp: '125/82', temp: '37.0', pulse: '74', status: 'Waiting Vitals' }
];

export default function NurseModule({
  patients = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [subSection, setSubSection] = useState('opd'); // opd, dressing, injection, inpatient, rch
  const [nursePatients, setNursePatients] = useState(patients.length > 0 ? patients : INITIAL_NURSE_PATIENTS);
  const [selectedPatient, setSelectedPatient] = useState(nursePatients[0] || null);

  // Vitals Form State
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

  const handleSaveVitals = (e) => {
    e.preventDefault();
    if (!selectedPatient) return;
    triggerToast(`Vitals recorded for ${selectedPatient.full_name}. Forwarded to Doctor.`);
    // Update patient status in list
    setNursePatients(nursePatients.map(p =>
      p.id === selectedPatient.id ? { ...p, status: 'Vitals Recorded' } : p
    ));
    if (onAssignForward) onAssignForward(selectedPatient);
  };

  const handleAddMaterial = () => {
    if (!newMatName) return;
    setMaterials([...materials, { name: newMatName, qty: 1, useType: 'Disposable' }]);
    setNewMatName('');
    triggerToast('Material added to procedure record.');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Nurse Station & Triage</h1>
          <p className="text-xs text-gray-500 font-normal">Vital signs measurement, wound care, and inpatient treatments</p>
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
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = subSection === tab.id;
          return (
            <button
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

      {/* Main 2-Column Working Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Patient Queue (Pure White Card, No Border) */}
        <div className="bg-white rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-gray-900">Nurse Queue</span>
            <span className="text-[10px] text-gray-400 font-normal">{nursePatients.length} waiting</span>
          </div>

          <div className="space-y-2">
            {nursePatients.map(p => {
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
                    <span className={`px-2 py-0.2 rounded-full text-[9px] font-normal ${
                      p.priority === 'Urgent'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-white/80 text-gray-600'
                    }`}>
                      {p.priority}
                    </span>
                  </div>
                  <div className="font-medium text-xs truncate">{p.full_name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{p.age} &bull; {p.payer_type}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Active Workbench */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
          {selectedPatient ? (
            <div>
              {/* Selected Patient Banner */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">{selectedPatient.full_name}</h2>
                  <p className="text-xs text-gray-400 font-normal">
                    MRN: <span className="font-mono text-gray-700">{selectedPatient.mrn}</span> &bull; Visit: #{selectedPatient.visit_id} &bull; {selectedPatient.payer_type}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onOpenPatientFile(selectedPatient)}
                    className="px-3 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-xs font-normal rounded-xl transition flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>File</span>
                  </button>
                  <button
                    onClick={() => onAssignForward(selectedPatient)}
                    className="px-3 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Forward</span>
                  </button>
                </div>
              </div>

              {/* 1. OPD VITALS FORM */}
              {subSection === 'opd' && (
                <form onSubmit={handleSaveVitals} className="mt-4 space-y-4 text-xs">
                  <div className="text-xs font-medium text-gray-800">Vital Signs Assessment</div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Temperature (°C) *</label>
                      <input
                        type="text"
                        value={vitals.temperature}
                        onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Blood Pressure (mmHg) *</label>
                      <input
                        type="text"
                        value={vitals.bp}
                        onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Pulse Rate (bpm) *</label>
                      <input
                        type="text"
                        value={vitals.pulse}
                        onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Weight (kg) *</label>
                      <input
                        type="text"
                        value={vitals.weight}
                        onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Respiration (/min)</label>
                      <input
                        type="text"
                        value={vitals.respiration}
                        onChange={(e) => setVitals({ ...vitals, respiration: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">SpO2 (%)</label>
                      <input
                        type="text"
                        value={vitals.spo2}
                        onChange={(e) => setVitals({ ...vitals, spo2: e.target.value })}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 mb-1">Triage Observation Notes</label>
                    <textarea
                      rows={2}
                      value={vitals.notes}
                      onChange={(e) => setVitals({ ...vitals, notes: e.target.value })}
                      placeholder="Note visible distress, visual pain score..."
                      className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white font-medium rounded-lg transition flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Save vitals & route to Doctor</span>
                    </button>
                  </div>
                </form>
              )}

              {/* 2. DRESSING & INJECTION */}
              {(subSection === 'dressing' || subSection === 'injection') && (
                <div className="mt-4 space-y-4 text-xs">
                  <div className="text-xs font-medium text-gray-800 capitalize">{subSection} Procedure & Materials</div>

                  <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
                    <div className="text-[11px] font-medium text-gray-700">Materials Used</div>
                    <div className="space-y-1">
                      {materials.map((m, i) => (
                        <div key={i} className="flex items-center justify-between text-gray-700 text-xs bg-white px-3 py-1.5 rounded-lg">
                          <span>{m.name}</span>
                          <span className="text-gray-400 font-normal text-[11px]">{m.qty} pcs &bull; {m.useType}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        placeholder="Add material (e.g. Syringe 5ml)..."
                        value={newMatName}
                        onChange={(e) => setNewMatName(e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-white rounded-lg border-0 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddMaterial}
                        className="px-3 py-1.5 bg-gray-800 text-white rounded-lg text-xs"
                      >
                        + Add
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => triggerToast(`${subSection} service confirmed and recorded.`)}
                      className="px-4 py-2 bg-[#2a52be] text-white rounded-xl font-normal"
                    >
                      Confirm procedure completed
                    </button>
                  </div>
                </div>
              )}

              {/* 3. INPATIENT CHART */}
              {subSection === 'inpatient' && (
                <div className="mt-4 space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Ward Treatment Sheet</div>
                  <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
                    <div className="flex justify-between text-gray-700">
                      <span>ALU 20/120mg Tabs (2 x 3)</span>
                      <span className="text-emerald-700 font-medium">Given (08:00 AM)</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Paracetamol 500mg (3 x 3)</span>
                      <span className="text-emerald-700 font-medium">Given (02:00 PM)</span>
                    </div>
                  </div>
                  <button
                    onClick={() => triggerToast("Drug dose administered to patient.")}
                    className="px-4 py-2 bg-[#2a52be] text-white rounded-xl font-normal"
                  >
                    Record dose administered
                  </button>
                </div>
              )}

              {/* 4. RCH */}
              {subSection === 'rch' && (
                <div className="mt-8 text-center text-gray-400 text-xs">
                  <Baby className="w-8 h-8 mx-auto text-[#2a52be] mb-2" />
                  <p className="font-medium text-gray-700">Reproductive & Child Health (RCH)</p>
                  <p className="text-[11px] text-gray-400 mt-1">Antenatal care and maternal health records</p>
                </div>
              )}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              Select a patient from the queue to start triage.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
