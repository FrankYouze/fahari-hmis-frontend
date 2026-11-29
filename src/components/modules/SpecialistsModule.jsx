import React, { useState } from 'react';
import {
  Eye,
  Activity,
  CheckCircle2,
  FileText,
  Clock,
  Sparkles
} from 'lucide-react';

export default function SpecialistsModule({
  onOpenPatientFile,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('dental'); // dental, eye, physio

  // Dental form
  const [selectedTooth, setSelectedTooth] = useState('11');
  const [dentalCondition, setDentalCondition] = useState('Dental Caries');

  // Eye Form
  const [visualAcuity, setVisualAcuity] = useState({ re: '6/6', le: '6/9', iop: '16 mmHg' });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Specialized Clinical Consultations</h1>
          <p className="text-xs text-gray-500 font-normal">Dental clinic charting, ophthalmology refraction, and physical rehabilitation</p>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'dental', label: 'Dental Clinic & FDI Charting' },
          { id: 'eye', label: 'Eye & Ophthalmology' },
          { id: 'physio', label: 'Physiotherapy & Rehab' }
        ].map(tab => (
          <button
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

      {/* DENTAL TAB */}
      {activeTab === 'dental' && (
        <div className="bg-white rounded-2xl p-5 space-y-4 text-md lg:min-h-[80vh]">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">FDI World Dental Federation Charting</h2>
            <p className="text-xs text-gray-400 font-normal">Click tooth number to log pathology or treatment plan</p>
          </div>

          {/* Interactive Tooth Grid */}
          <div className="p-4 bg-[#f0f3f8] rounded-xl space-y-3">
            <div className="text-[11px] font-medium text-gray-600 text-center">Maxillary Upper Arch</div>
            <div className="flex justify-center flex-wrap gap-1.5">
              {['18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28'].map(tooth => (
                <button
                  key={tooth}
                  onClick={() => setSelectedTooth(tooth)}
                  className={`w-8 h-8 rounded-lg font-mono text-xs font-medium transition ${
                    selectedTooth === tooth
                      ? 'bg-[#2a52be] text-white shadow-2xs'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tooth}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-medium text-gray-600 text-center pt-2">Mandibular Lower Arch</div>
            <div className="flex justify-center flex-wrap gap-1.5">
              {['48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'].map(tooth => (
                <button
                  key={tooth}
                  onClick={() => setSelectedTooth(tooth)}
                  className={`w-8 h-8 rounded-lg font-mono text-xs font-medium transition ${
                    selectedTooth === tooth
                      ? 'bg-[#2a52be] text-white shadow-2xs'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tooth}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Selected Tooth</label>
              <input type="text" readOnly value={`Tooth #${selectedTooth}`} className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-medium text-[#2a52be]" />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Condition / Procedure</label>
              <select
                value={dentalCondition}
                onChange={(e) => setDentalCondition(e.target.value)}
                className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
              >
                <option>Dental Caries (Filling)</option>
                <option>Root Canal Treatment (RCT)</option>
                <option>Surgical Extraction</option>
                <option>Scaling & Polishing</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => triggerToast(`Tooth #${selectedTooth} marked with ${dentalCondition}. Record saved.`)}
              className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save Dental Chart</span>
            </button>
          </div>
        </div>
      )}

      {/* EYE TAB */}
      {activeTab === 'eye' && (
        <div className="bg-white rounded-2xl p-5 space-y-4 text-md lg:min-h-[80vh] w-full">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Ophthalmic Examination & Refraction</h2>
            <p className="text-xs text-gray-400 font-normal">Snellen visual acuity, intraocular pressure (IOP), and fundoscopy</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Right Eye (OD) Acuity</label>
              <input
                type="text"
                value={visualAcuity.re}
                onChange={(e) => setVisualAcuity({ ...visualAcuity, re: e.target.value })}
                className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Left Eye (OS) Acuity</label>
              <input
                type="text"
                value={visualAcuity.le}
                onChange={(e) => setVisualAcuity({ ...visualAcuity, le: e.target.value })}
                className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Intraocular Pressure</label>
              <input
                type="text"
                value={visualAcuity.iop}
                onChange={(e) => setVisualAcuity({ ...visualAcuity, iop: e.target.value })}
                className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-600 mb-1">Spectacle Prescription / Optical Advice</label>
            <input type="text" placeholder="e.g. +1.50 DS both eyes for reading" className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs" />
          </div>

          <button
            onClick={() => triggerToast("Eye exam and optical prescription saved.")}
            className="px-4 py-2 bg-[#2a52be] text-white text-xs rounded-xl font-normal"
          >
            Save Eye Record
          </button>
        </div>
      )}

      {/* PHYSIO TAB */}
      {activeTab === 'physio' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-md  w-full">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Physiotherapy & Rehabilitation</h2>
            <p className="text-xs text-gray-400 font-normal">Physical therapy sessions, joint mobility exercise, and post-stroke rehab</p>
          </div>

          <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
            <div className="text-[11px] font-medium text-gray-700">Prescribed Therapy Modalities</div>
            <div className="space-y-1">
              <div className="flex justify-between bg-white px-3 py-1.5 rounded-lg text-gray-700">
                <span>Lumbar Spine Traction (Mechanical)</span>
                <span className="text-emerald-700 font-medium">Session 3 of 6</span>
              </div>
              <div className="flex justify-between bg-white px-3 py-1.5 rounded-lg text-gray-700">
                <span>Therapeutic Ultrasound 1MHz</span>
                <span className="text-emerald-700 font-medium">Completed</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => triggerToast("Physiotherapy session logged successfully.")}
            className="px-4 py-2 bg-[#2a52be] text-white text-xs rounded-xl font-normal"
          >
            Record Therapy Session
          </button>
        </div>
      )}

    </div>
  );
}
