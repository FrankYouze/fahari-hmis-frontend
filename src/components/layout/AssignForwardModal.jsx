import React, { useState } from 'react';
import { X, Send, Check } from 'lucide-react';

export default function AssignForwardModal({
  isOpen,
  onClose,
  patient,
  departments = [],
  users = [],
  onAssignForward
}) {
  const [selectedInsurer, setSelectedInsurer] = useState(patient?.payer_type || 'UNINSURED');
  const [targetDept, setTargetDept] = useState('DOCTORS');
  const [targetUser, setTargetUser] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !patient) return null;

  const filteredUsers = users.filter(u =>
    targetDept ? u.department.toLowerCase().includes(targetDept.toLowerCase()) || targetDept === 'DOCTORS' : true
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      if (onAssignForward) {
        onAssignForward({
          patientId: patient.id,
          targetDept,
          targetUser: targetUser || 'On-Duty Staff',
          comment,
          insurer: selectedInsurer
        });
      }
      setSubmitted(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 select-none">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-up">
        
        {/* Header */}
        <div className="p-4 bg-[#f0f3f8] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
              Route & Assign Patient
            </h2>
            <p className="text-xs text-gray-400 font-normal">
              Forward {patient.full_name} ({patient.mrn})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-700 bg-white rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div>
            <label className="block text-[11px] font-medium text-gray-600 mb-1">Target Department *</label>
            <select
              value={targetDept}
              onChange={(e) => setTargetDept(e.target.value)}
              className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-xs font-normal"
            >
              <option value="DOCTORS">Doctor OPD Workbench</option>
              <option value="NURSE">Nurse Station & Triage</option>
              <option value="LABORATORY">Health Laboratory</option>
              <option value="RADIOLOGY">Radiology & Imaging</option>
              <option value="PHARMACY">Pharmacy Dispensary</option>
              <option value="CASHIER">Cashier & POS</option>
              <option value="INPATIENT">Inpatient (IPD) Ward</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-600 mb-1">Assign to Staff Member (Optional)</label>
            <select
              value={targetUser}
              onChange={(e) => setTargetUser(e.target.value)}
              className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-xs font-normal"
            >
              <option value="">-- Any On-Duty Staff --</option>
              {filteredUsers.map(u => (
                <option key={u.id} value={u.name}>{u.name} ({u.role})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-600 mb-1">Routing Instructions / Clinical Note</label>
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="e.g. Please expedite lab specimen or check BP..."
              className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-xs font-normal resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitted}
              className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-lg text-xs font-medium transition flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitted ? 'Routing...' : 'Forward Patient'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
