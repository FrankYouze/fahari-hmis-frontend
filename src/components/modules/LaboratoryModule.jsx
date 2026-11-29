import React, { useState } from 'react';
import {
  FlaskConical,
  CheckCircle2,
  Paperclip,
  Eye,
  Send,
  Plus
} from 'lucide-react';

const INITIAL_LAB_ORDERS = [
  { id: 'LAB-001', service_name: 'Full Blood Picture (FBP)', patient_name: 'CLAUDIA KAMILI KOMBE', mrn: '10 05 21', visit_id: 'V-881', date: '2026-11-28', price: 15000, result: '', recommendation: '', comment: '', confirmed: false, approved: false, is_done: false },
  { id: 'LAB-002', service_name: 'Malaria Parasite (mRDT & Slide)', patient_name: 'RASHID BAKARI OMARI', mrn: '37 05 21', visit_id: 'V-883', date: '2026-11-28', price: 8000, result: 'Positive - P. falciparum (++)', recommendation: 'Start Artemether-Lumefantrine immediately', comment: 'Rings observed on thick blood film', confirmed: true, approved: false, is_done: false },
  { id: 'LAB-003', service_name: 'Urinalysis (Complete Dipstick)', patient_name: 'AMINA SALUM SAID', mrn: '24 05 21', visit_id: 'V-882', date: '2026-11-28', price: 5000, result: 'Normal. No protein, glucose negative, pH 6.0', recommendation: 'No urinary tract infection detected', comment: 'Clear yellow specimen', confirmed: true, approved: true, is_done: true },
  { id: 'LAB-004', service_name: 'Serum Creatinine & BUN', patient_name: 'JOHN MICHAEL MWANGI', mrn: '41 05 21', visit_id: 'V-884', date: '2026-11-28', price: 18000, result: 'Creatinine: 84 umol/L, Urea: 4.2 mmol/L', recommendation: 'Renal function within normal limits', comment: 'Specimen processed on Mindray BS-240', confirmed: true, approved: true, is_done: true }
];

export default function LaboratoryModule({
  orders = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [labOrders, setLabOrders] = useState(orders.length > 0 ? orders : INITIAL_LAB_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState(labOrders[0] || null);

  // Result entry form
  const [resultText, setResultText] = useState(labOrders[0]?.result || '');
  const [recommendation, setRecommendation] = useState(labOrders[0]?.recommendation || '');
  const [comment, setComment] = useState(labOrders[0]?.comment || '');
  const [confirmBox, setConfirmBox] = useState(labOrders[0]?.confirmed || false);
  const [approveBox, setApproveBox] = useState(labOrders[0]?.approved || false);

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleSelectOrder = (ord) => {
    setSelectedOrder(ord);
    setResultText(ord.result || '');
    setRecommendation(ord.recommendation || '');
    setComment(ord.comment || '');
    setConfirmBox(ord.confirmed || false);
    setApproveBox(ord.approved || false);
  };

  const handleSubmitResult = (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    if (!confirmBox || !approveBox) {
      triggerToast('Please check both Confirm and Approve check boxes to verify.');
      return;
    }

    const updated = labOrders.map(o =>
      o.id === selectedOrder.id
        ? { ...o, result: resultText, recommendation, comment, confirmed: true, approved: true, is_done: true }
        : o
    );
    setLabOrders(updated);
    setSelectedOrder({ ...selectedOrder, result: resultText, recommendation, comment, confirmed: true, approved: true, is_done: true });
    triggerToast(`Lab result verified & approved for ${selectedOrder.patient_name}`);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Health Laboratory Diagnostics</h1>
          <p className="text-xs text-gray-500 font-normal">Diagnostic pathology, dual-signoff verification, and specimen results</p>
        </div>
      </div>

      {/* Main 2-Column Working Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Lab Orders Queue */}
        <div className="bg-white rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-gray-900">Lab Orders</span>
            <span className="text-[10px] text-gray-400 font-normal">{labOrders.length} orders</span>
          </div>

          <div className="space-y-2">
            {labOrders.map(ord => {
              const isSelected = selectedOrder?.id === ord.id;
              return (
                <div
                  key={ord.id}
                  onClick={() => handleSelectOrder(ord)}
                  className={`p-3 rounded-xl cursor-pointer transition ${
                    isSelected
                      ? 'bg-[#eef4ff] text-[#2a52be]'
                      : 'bg-[#f0f3f8] hover:bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-mono font-medium">{ord.id}</span>
                    <span className={`px-2 py-0.2 rounded-full text-[9px] font-normal ${
                      ord.is_done
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-800'
                    }`}>
                      {ord.is_done ? 'Approved' : 'Pending Result'}
                    </span>
                  </div>
                  <div className="font-medium text-xs truncate">{ord.service_name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{ord.patient_name} &bull; {ord.mrn}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Result Entry Desk */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
          {selectedOrder ? (
            <form onSubmit={handleSubmitResult} className="space-y-4 text-xs">
              {/* Selected Order Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">{selectedOrder.service_name}</h2>
                  <p className="text-xs text-gray-400 font-normal">
                    Patient: <strong className="text-gray-700">{selectedOrder.patient_name}</strong> &bull; MRN: {selectedOrder.mrn} &bull; Fee: TZS {selectedOrder.price?.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
                    selectedOrder.is_done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                  }`}>
                    {selectedOrder.is_done ? 'Verified & Signed' : 'Awaiting Technologist'}
                  </span>
                </div>
              </div>

              {/* Result Input Area */}
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Test Finding / Quantitative Result *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Enter positive/negative findings, cellular counts, or reference ranges..."
                  value={resultText}
                  onChange={(e) => setResultText(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Clinical Recommendation</label>
                  <input
                    type="text"
                    placeholder="e.g. Clinical correlation suggested..."
                    value={recommendation}
                    onChange={(e) => setRecommendation(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Technologist Comments</label>
                  <input
                    type="text"
                    placeholder="Calibration valid, specimen volume adequate..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
              </div>

              {/* Dual Verification Checkboxes */}
              <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
                <div className="text-[11px] font-medium text-gray-700">Dual Verification Signoff</div>
                
                <label className="flex items-center space-x-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmBox}
                    onChange={(e) => setConfirmBox(e.target.checked)}
                    className="rounded text-[#2a52be]"
                  />
                  <span>1. Confirmed findings against instrument output calibration</span>
                </label>

                <label className="flex items-center space-x-2 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={approveBox}
                    onChange={(e) => setApproveBox(e.target.checked)}
                    className="rounded text-[#2a52be]"
                  />
                  <span>2. Approved & electronically signed for clinician review</span>
                </label>
              </div>

              {/* Reagents consumed */}
              <div className="p-3 bg-[#f0f3f8] rounded-xl text-gray-600 text-xs flex items-center justify-between">
                <span>Reagents: EDTA Vacutainer x1, Giemsa stain 5ml</span>
                <span className="text-[10px] text-gray-400">Deducted from store</span>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white font-normal rounded-xl transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Submit verified lab result</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              Select an order from the queue to enter results.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
