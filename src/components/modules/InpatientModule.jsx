import React, { useState } from 'react';
import {
  Bed,
  Users,
  CheckCircle2,
  Calendar,
  Eye,
  Send,
  Plus,
  Clock,
  Activity
} from 'lucide-react';

const INITIAL_BEDS = [
  { id: 'B-101', ward: 'Medical Ward', room: 'Room 101', bedNo: 'Bed 1', patient: 'CLAUDIA KAMILI KOMBE', mrn: '10 05 21', admittedDate: '2026-11-25', days: 3, doctor: 'Dr. Stanslaus Nsemiwe', status: 'Occupied', payer: 'UNINSURED' },
  { id: 'B-102', ward: 'Medical Ward', room: 'Room 101', bedNo: 'Bed 2', patient: null, mrn: null, admittedDate: null, days: 0, doctor: null, status: 'Available', payer: null },
  { id: 'B-103', ward: 'Medical Ward', room: 'Room 102', bedNo: 'Bed 3', patient: 'JOHN MICHAEL MWANGI', mrn: '41 05 21', admittedDate: '2026-11-26', days: 2, doctor: 'Dr. Stanslaus Nsemiwe', status: 'Occupied', payer: 'STRATERGY' },
  { id: 'B-104', ward: 'Medical Ward', room: 'Room 102', bedNo: 'Bed 4', patient: null, mrn: null, admittedDate: null, days: 0, doctor: null, status: 'Available', payer: null },
  { id: 'B-201', ward: 'Surgical Ward', room: 'Room 201', bedNo: 'Bed 1', patient: 'RASHID BAKARI OMARI', mrn: '37 05 21', admittedDate: '2026-11-27', days: 1, doctor: 'Dr. Floyd Miles', status: 'Occupied', payer: 'UNINSURED' },
  { id: 'B-202', ward: 'Surgical Ward', room: 'Room 201', bedNo: 'Bed 2', patient: null, mrn: null, admittedDate: null, days: 0, doctor: null, status: 'Available', payer: null },
  { id: 'B-301', ward: 'Paediatric Ward', room: 'Room 301', bedNo: 'Bed 1', patient: 'AMINA SALUM SAID', mrn: '24 05 21', admittedDate: '2026-11-24', days: 4, doctor: 'Dr. Stanslaus Nsemiwe', status: 'Occupied', payer: 'NHIF' },
  { id: 'B-302', ward: 'Paediatric Ward', room: 'Room 301', bedNo: 'Bed 2', patient: null, mrn: null, admittedDate: null, days: 0, doctor: null, status: 'Cleaning', payer: null }
];

export default function InpatientModule({
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('matrix'); // matrix, rounds, discharge
  const [beds, setBeds] = useState(INITIAL_BEDS);
  const [selectedWard, setSelectedWard] = useState('ALL');
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [admitTargetBed, setAdmitTargetBed] = useState(null);
  const [admitPatientName, setAdmitPatientName] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleOpenAdmit = (bed) => {
    setAdmitTargetBed(bed);
    setShowAdmitModal(true);
  };

  const handleAdmitSubmit = (e) => {
    e.preventDefault();
    if (!admitPatientName || !admitTargetBed) return;
    const updated = beds.map(b =>
      b.id === admitTargetBed.id
        ? {
            ...b,
            status: 'Occupied',
            patient: admitPatientName.toUpperCase(),
            mrn: `${Math.floor(Math.random() * 80 + 10)} 05 21`,
            admittedDate: new Date().toISOString().split('T')[0],
            days: 1,
            doctor: 'Dr. Stanslaus Nsemiwe',
            payer: 'UNINSURED'
          }
        : b
    );
    setBeds(updated);
    setShowAdmitModal(false);
    triggerToast(`Patient ${admitPatientName} admitted to ${admitTargetBed.ward} (${admitTargetBed.bedNo})`);
    setAdmitPatientName('');
  };

  const handleDischarge = (bed) => {
    const updated = beds.map(b =>
      b.id === bed.id ? { ...b, status: 'Available', patient: null, mrn: null, days: 0 } : b
    );
    setBeds(updated);
    triggerToast(`Discharge clearance completed for ${bed.patient}. Bed marked Available.`);
  };

  const filteredBeds = selectedWard === 'ALL'
    ? beds
    : beds.filter(b => b.ward === selectedWard);

  const occupiedCount = beds.filter(b => b.status === 'Occupied').length;
  const availableCount = beds.filter(b => b.status === 'Available').length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Inpatient (IPD) Ward Matrix</h1>
          <p className="text-xs text-gray-500 font-normal">Bed management, admissions, doctor ward rounds, and discharge clearance</p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center gap-2">
          <div className="bg-white px-3 py-1.5 rounded-xl text-xs font-normal text-gray-700 flex items-center gap-2">
            <span>Occupied: <strong className="text-[#2a52be]">{occupiedCount}</strong></span>
            <span>&bull;</span>
            <span>Available: <strong className="text-emerald-700">{availableCount}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="flex items-center justify-between flex-wrap gap-2 bg-white  rounded-2xl">
        <div className="main-tab-rail flex-1">
          {[
            { id: 'matrix', label: 'Ward Bed Matrix' },
            { id: 'rounds', label: 'Doctor Ward Rounds' },
            { id: 'discharge', label: 'Discharge Desk' }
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

        {/* Ward Filter */}
        <select
          value={selectedWard}
          onChange={(e) => setSelectedWard(e.target.value)}
          className="px-3 py-1.5 bg-[#f0f3f8] rounded-lg text-xs text-gray-700 border-0 outline-none"
        >
          <option value="ALL">All Wards</option>
          <option value="Medical Ward">Medical Ward</option>
          <option value="Surgical Ward">Surgical Ward</option>
          <option value="Paediatric Ward">Paediatric Ward</option>
        </select>
      </div>

      {/* TAB 1: BED MATRIX */}
      {activeTab === 'matrix' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filteredBeds.map(bed => {
            const isOccupied = bed.status === 'Occupied';
            const isAvailable = bed.status === 'Available';
            return (
              <div
                key={bed.id}
                className="bg-white rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-gray-900">{bed.ward}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                      isOccupied
                        ? 'bg-blue-50 text-[#2a52be]'
                        : isAvailable
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-800'
                    }`}>
                      {bed.status}
                    </span>
                  </div>

                  <div className="text-[11px] text-gray-400 mt-0.5">{bed.room} &bull; {bed.bedNo}</div>

                  {isOccupied ? (
                    <div className="mt-3 p-2.5 bg-[#f0f3f8] rounded-xl text-xs space-y-1">
                      <div className="font-medium text-gray-900 truncate">{bed.patient}</div>
                      <div className="text-[10px] text-gray-500 font-mono">MRN: {bed.mrn} &bull; Day {bed.days}</div>
                      <div className="text-[10px] text-gray-600">Doc: {bed.doctor}</div>
                    </div>
                  ) : (
                    <div className="mt-3 p-4 bg-[#f0f3f8] rounded-xl text-center text-xs text-gray-400 font-normal">
                      Bed is clean and ready
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-1">
                  {isOccupied ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => triggerToast(`Ward round chart opened for ${bed.patient}`)}
                        className="flex-1 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Round Chart
                      </button>
                      <button
                        onClick={() => handleDischarge(bed)}
                        className="py-1.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Discharge
                      </button>
                    </div>
                  ) : isAvailable ? (
                    <button
                      onClick={() => handleOpenAdmit(bed)}
                      className="w-full py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-md font-semibold rounded-lg transition flex items-center justify-center gap-1"
                    >
                      <Plus className="w-3 h-3 " />
                      <span>Admit Patient</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setBeds(beds.map(b => b.id === bed.id ? { ...b, status: 'Available' } : b));
                        triggerToast('Bed cleaned and marked available.');
                      }}
                      className="w-full py-1.5 bg-amber-50 text-amber-800 text-[11px] font-normal rounded-lg"
                    >
                      Mark Cleaned
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: WARD ROUNDS */}
      {activeTab === 'rounds' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-md lg:min-h-[80vh]">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Clinician Daily Ward Rounds</h2>
            <p className="text-xs text-gray-400 font-normal">Record progress notes, morning vital trends, and medication reviews</p>
          </div>

          <div className="overflow-x-auto rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Ward & Bed</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">Admit Date</th>
                  <th className="py-2.5 px-3">Primary Diagnosis</th>
                  <th className="py-2.5 px-3">Attending Physician</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {beds.filter(b => b.status === 'Occupied').map(b => (
                  <tr key={b.id}>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{b.ward} ({b.bedNo})</td>
                    <td className="py-2.5 px-3 font-medium text-gray-800">{b.patient}</td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">{b.admittedDate}</td>
                    <td className="py-2.5 px-3 text-gray-700">Severe Malaria / Sepsis</td>
                    <td className="py-2.5 px-3 text-gray-600">{b.doctor}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => triggerToast(`Ward round note recorded for ${b.patient}`)}
                        className="px-3 py-1 bg-[#2a52be] text-white rounded-lg text-[11px] font-normal"
                      >
                        Enter Note
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: DISCHARGE */}
      {activeTab === 'discharge' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-md lg:min-h-[80vh]">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Discharge Clearance Matrix</h2>
            <p className="text-xs text-gray-400 font-normal">Verify cashier billing clearance and pharmacy discharge medications</p>
          </div>

          <div className="space-y-2">
            {beds.filter(b => b.status === 'Occupied').map(b => (
              <div key={b.id} className="p-3 bg-[#f0f3f8] rounded-xl flex items-center justify-between flex-wrap gap-2">
                <div>
                  <div className="font-medium text-gray-900">{b.patient} ({b.ward} - {b.bedNo})</div>
                  <div className="text-[11px] text-gray-400">Length of stay: {b.days} days &bull; Payer: {b.payer}</div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-normal">
                    Pharmacy Cleared
                  </span>
                  <button
                    onClick={() => handleDischarge(b)}
                    className="px-3.5 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs font-normal"
                  >
                    Complete Discharge
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admit Modal */}
      {showAdmitModal && admitTargetBed && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden animate-fade-up">
            <div className="p-4 bg-[#f0f3f8] flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-900">
                Admit to {admitTargetBed.ward} ({admitTargetBed.bedNo})
              </h3>
              <button
                onClick={() => setShowAdmitModal(false)}
                className="text-gray-400 hover:text-gray-600 text-sm"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAdmitSubmit} className="p-4 space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Patient Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Salum Juma Mgaya"
                  value={admitPatientName}
                  onChange={(e) => setAdmitPatientName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Admission Diagnosis</label>
                <input
                  type="text"
                  placeholder="e.g. Post-op recovery"
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAdmitModal(false)}
                  className="px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs text-white bg-[#2a52be] hover:bg-[#2345a3] rounded-xl font-normal"
                >
                  Confirm admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
