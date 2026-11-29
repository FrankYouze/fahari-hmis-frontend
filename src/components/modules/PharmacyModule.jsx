import React, { useState } from 'react';
import {
  Pill,
  CheckCircle2,
  Eye,
  FileCheck,
  Send,
  Bed,
  Check
} from 'lucide-react';

const INITIAL_PHARMACY_PATIENTS = [
  { id: 'P001', mrn: '10 05 21', visit_id: 'V-881', full_name: 'CLAUDIA KAMILI KOMBE', age: '32 Years', gender: 'Female', payer_type: 'UNINSURED', status: 'Payment Verified', total: 92000 },
  { id: 'P002', mrn: '24 05 21', visit_id: 'V-882', full_name: 'AMINA SALUM SAID', age: '28 Years', gender: 'Female', payer_type: 'NHIF', status: 'NHIF Approved', total: 5000 },
  { id: 'P004', mrn: '41 05 21', visit_id: 'V-884', full_name: 'JOHN MICHAEL MWANGI', age: '55 Years', gender: 'Male', payer_type: 'STRATERGY', status: 'Pre-Authorized', total: 42000 }
];

export default function PharmacyModule({
  patients = [],
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('outpatient'); // outpatient, ward_dispense, invoice_verification
  const [pharmacyPatients, setPharmacyPatients] = useState(patients.length > 0 ? patients : INITIAL_PHARMACY_PATIENTS);
  const [selectedPatient, setSelectedPatient] = useState(pharmacyPatients[0] || null);

  // Checkbox confirmation states
  const [checkedItems, setCheckedItems] = useState({ 1: true, 2: true, 3: true });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const isInsured = selectedPatient?.payer_type !== 'UNINSURED';

  const handleDispense = () => {
    if (!selectedPatient) return;
    triggerToast(`Prescription dispensed to ${selectedPatient.full_name}. Inventory stock updated.`);
    setPharmacyPatients(pharmacyPatients.map(p =>
      p.id === selectedPatient.id ? { ...p, status: 'Dispensed' } : p
    ));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Pharmacy Dispensary & Stock Control</h1>
          <p className="text-xs text-gray-500 font-normal">Outpatient prescription dispensing, ward stock issues, and clearance</p>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'outpatient', label: 'Outpatient Dispensing', icon: Pill },
          { id: 'ward_dispense', label: 'Dispense to Ward Nurse', icon: Bed },
          { id: 'invoice_verification', label: 'Invoice Verification', icon: FileCheck }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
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
        
        {/* Left Column: Orders Queue */}
        <div className="bg-white rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-gray-900">Prescription Orders</span>
            <span className="text-[10px] text-gray-400 font-normal">{pharmacyPatients.length} orders</span>
          </div>

          <div className="space-y-2">
            {pharmacyPatients.map(p => {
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
                    <span className="px-2 py-0.2 rounded-full text-[9px] bg-white/80 text-gray-600 font-normal">
                      {p.payer_type}
                    </span>
                  </div>
                  <div className="font-medium text-xs truncate">{p.full_name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">
                    Status: <strong className="font-medium text-emerald-700">{p.status}</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Dispensing Details */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
          {selectedPatient ? (
            <div>
              {/* Selected Patient Banner */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">{selectedPatient.full_name}</h2>
                  <p className="text-xs text-gray-400 font-normal">
                    MRN: <span className="font-mono text-gray-700">{selectedPatient.mrn}</span> &bull; {selectedPatient.payer_type}
                  </p>
                </div>

                <button
                  onClick={() => onOpenPatientFile(selectedPatient)}
                  className="px-3 py-1.5 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 text-xs font-normal rounded-xl transition flex items-center gap-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview file</span>
                </button>
              </div>

              {/* OUTPATIENT DISPENSING TAB */}
              {activeTab === 'outpatient' && (
                <div className="mt-4 space-y-4 text-xs">
                  {/* Financial Overview Tiles */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 bg-[#f0f3f8] rounded-xl">
                      <span className="text-[10px] text-gray-400 block font-normal">Payer Category</span>
                      <strong className="text-xs font-medium text-gray-800">{selectedPatient.payer_type}</strong>
                    </div>
                    <div className="p-3 bg-[#f0f3f8] rounded-xl">
                      <span className="text-[10px] text-gray-400 block font-normal">Clearance</span>
                      <strong className="text-xs font-medium text-emerald-700">Receipt Verified</strong>
                    </div>
                    <div className="p-3 bg-[#f0f3f8] rounded-xl">
                      <span className="text-[10px] text-gray-400 block font-normal">Invoice Total</span>
                      <strong className="text-xs font-medium text-gray-900 font-mono">TZS {selectedPatient.total?.toLocaleString()}</strong>
                    </div>
                  </div>

                  {/* Prescription Confirmation Table */}
                  <div className="overflow-x-auto rounded-xl">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                        <tr>
                          <th className="py-2.5 px-3">Medicine / Drug Description</th>
                          <th className="py-2.5 px-3">Quantity</th>
                          <th className="py-2.5 px-3">Unit Price</th>
                          <th className="py-2.5 px-3">Amount</th>
                          <th className="py-2.5 px-3 text-center">Confirm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-gray-900">Artemether-Lumefantrine 20/120mg Tabs</td>
                          <td className="py-2.5 px-3">24</td>
                          <td className="py-2.5 px-3 font-mono">1,500</td>
                          <td className="py-2.5 px-3 font-mono">36,000</td>
                          <td className="py-2.5 px-3 text-center">
                            <input
                              type="checkbox"
                              checked={checkedItems[1]}
                              onChange={(e) => setCheckedItems({ ...checkedItems, 1: e.target.checked })}
                              className="rounded text-[#2a52be]"
                            />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-gray-900">Paracetamol 500mg Film-Coated Tabs</td>
                          <td className="py-2.5 px-3">30</td>
                          <td className="py-2.5 px-3 font-mono">200</td>
                          <td className="py-2.5 px-3 font-mono">6,000</td>
                          <td className="py-2.5 px-3 text-center">
                            <input
                              type="checkbox"
                              checked={checkedItems[2]}
                              onChange={(e) => setCheckedItems({ ...checkedItems, 2: e.target.checked })}
                              className="rounded text-[#2a52be]"
                            />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3 font-medium text-gray-900">Amoxicillin 500mg Caps</td>
                          <td className="py-2.5 px-3">20</td>
                          <td className="py-2.5 px-3 font-mono">2,500</td>
                          <td className="py-2.5 px-3 font-mono">50,000</td>
                          <td className="py-2.5 px-3 text-center">
                            <input
                              type="checkbox"
                              checked={checkedItems[3]}
                              onChange={(e) => setCheckedItems({ ...checkedItems, 3: e.target.checked })}
                              className="rounded text-[#2a52be]"
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-150">
                    <span className="text-xs text-gray-400 font-normal">
                      Verified with pharmacist digital signature
                    </span>
                    <button
                      onClick={handleDispense}
                      className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-medium rounded-lg transition flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Dispense drugs & finalize</span>
                    </button>
                  </div>
                </div>
              )}

              {/* WARD DISPENSING TAB */}
              {activeTab === 'ward_dispense' && (
                <div className="mt-4 space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Handover to Ward Incharge Nurse</div>
                  <div className="p-3 bg-[#f0f3f8] rounded-xl space-y-2">
                    <div className="flex justify-between text-gray-700">
                      <span>Quinine IV Infusion (300mg/ml)</span>
                      <span className="font-mono font-medium">Qty: 4 ampoules</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Normal Saline 0.9% 500ml</span>
                      <span className="font-mono font-medium">Qty: 2 bags</span>
                    </div>
                  </div>
                  <button
                    onClick={() => triggerToast("Drugs handed over to Ward Nurse Sr. Nengepeta.")}
                    className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-medium rounded-lg transition"
                  >
                    Submit handover record
                  </button>
                </div>
              )}

              {/* INVOICE VERIFICATION TAB */}
              {activeTab === 'invoice_verification' && (
                <div className="mt-4 space-y-3 text-xs">
                  <div className="text-xs font-medium text-gray-800">Pharmacy Price Auditing</div>
                  <div className="p-3 bg-[#f0f3f8] rounded-xl text-gray-700 space-y-1">
                    <div>Items count: <strong>3 line items</strong></div>
                    <div>Total cost: <strong className="font-mono">TZS 92,000.00</strong></div>
                    <div>Status: <span className="text-emerald-700 font-medium">Audit verified</span></div>
                  </div>
                  <button
                    onClick={() => triggerToast("Invoice verified and cleared.")}
                    className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-medium rounded-lg transition"
                  >
                    Verify & Confirm
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              Select a prescription order from the queue to dispense.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
