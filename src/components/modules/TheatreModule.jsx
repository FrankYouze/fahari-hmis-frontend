import React, { useState } from 'react';
import {
  Scissors,
  CheckCircle2,
  Clock,
  User,
  Calendar,
  Eye,
  Send,
  Plus
} from 'lucide-react';

const INITIAL_SURGERIES = [
  { id: 'SRG-001', procedure: 'Emergency Appendectomy', patient: 'RASHID BAKARI OMARI', mrn: '37 05 21', surgeon: 'Dr. Floyd Miles', anaesthetist: 'Dr. Joseph K.', theatre: 'Main Theatre 1', time: '11:00 AM', status: 'In Theatre', priority: 'Emergency' },
  { id: 'SRG-002', procedure: 'Elective Inguinal Hernia Repair', patient: 'JOHN MICHAEL MWANGI', mrn: '41 05 21', surgeon: 'Dr. Floyd Miles', anaesthetist: 'Dr. Joseph K.', theatre: 'Theatre 2 (Minor)', time: '02:00 PM', status: 'Pre-Op Prep', priority: 'Elective' }
];

export default function TheatreModule({
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [surgeries, setSurgeries] = useState(INITIAL_SURGERIES);
  const [selectedSurgery, setSelectedSurgery] = useState(INITIAL_SURGERIES[0]);
  const [opNotes, setOpNotes] = useState('McBurney incision made. Inflamed appendix visualized with retrocecal orientation. Mesoappendix ligated, base transfixed and inverted. Hemostasis secure. Layered closure.');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleCompleteSurgery = () => {
    const updated = surgeries.map(s =>
      s.id === selectedSurgery.id ? { ...s, status: 'Recovery Room' } : s
    );
    setSurgeries(updated);
    setSelectedSurgery({ ...selectedSurgery, status: 'Recovery Room' });
    triggerToast(`Surgical record finalized for ${selectedSurgery.patient}. Transferred to PACU.`);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Operating Theatre Suite</h1>
          <p className="text-xs text-gray-500 font-normal">Surgical schedule, intra-operative records, anaesthesia charts, and consumables</p>
        </div>
      </div>

      {/* Main 2-Column Working Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Theatre Schedule Queue */}
        <div className="bg-white rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-gray-900">Today's Schedule</span>
            <span className="text-[10px] text-gray-400 font-normal">{surgeries.length} procedures</span>
          </div>

          <div className="space-y-2">
            {surgeries.map(s => {
              const isSelected = selectedSurgery?.id === s.id;
              return (
                <div
                  key={s.id}
                  onClick={() => setSelectedSurgery(s)}
                  className={`p-3 rounded-xl cursor-pointer transition ${
                    isSelected
                      ? 'bg-[#eef4ff] text-[#2a52be]'
                      : 'bg-[#f0f3f8] hover:bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-mono font-medium">{s.id}</span>
                    <span className={`px-2 py-0.2 rounded-full text-[9px] font-normal ${
                      s.status === 'In Theatre' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      {s.status}
                    </span>
                  </div>
                  <div className="font-medium text-xs truncate">{s.procedure}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{s.patient} &bull; {s.time}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Theatre Record */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
          {selectedSurgery ? (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">{selectedSurgery.procedure}</h2>
                  <p className="text-xs text-gray-400 font-normal">
                    Patient: <strong className="text-gray-700">{selectedSurgery.patient}</strong> &bull; MRN: {selectedSurgery.mrn} &bull; {selectedSurgery.theatre}
                  </p>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  selectedSurgery.status === 'In Theatre' ? 'bg-amber-50 text-amber-900' : 'bg-emerald-50 text-emerald-700'
                }`}>
                  {selectedSurgery.status}
                </span>
              </div>

              {/* Surgical Team Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-3 bg-[#f0f3f8] rounded-xl">
                  <span className="text-[10px] text-gray-400 block font-normal">Lead Surgeon</span>
                  <span className="font-medium text-gray-800">{selectedSurgery.surgeon}</span>
                </div>
                <div className="p-3 bg-[#f0f3f8] rounded-xl">
                  <span className="text-[10px] text-gray-400 block font-normal">Anaesthetist</span>
                  <span className="font-medium text-gray-800">{selectedSurgery.anaesthetist}</span>
                </div>
                <div className="p-3 bg-[#f0f3f8] rounded-xl">
                  <span className="text-[10px] text-gray-400 block font-normal">Scrub Nurse</span>
                  <span className="font-medium text-gray-800">Sr. Angela Mwita</span>
                </div>
                <div className="p-3 bg-[#f0f3f8] rounded-xl">
                  <span className="text-[10px] text-gray-400 block font-normal">Scheduled Time</span>
                  <span className="font-medium text-gray-800">{selectedSurgery.time}</span>
                </div>
              </div>

              {/* Intra-Op Notes */}
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Intra-Operative Surgical Findings & Technique</label>
                <textarea
                  rows={4}
                  value={opNotes}
                  onChange={(e) => setOpNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleCompleteSurgery}
                  className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finalize & Transfer to PACU</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              Select a procedure from the schedule.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
