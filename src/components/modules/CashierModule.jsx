import React, { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Receipt,
  Eye,
  Plus,
  Printer,
  Smartphone,
  Banknote,
  Search,
  DollarSign
} from 'lucide-react';

const INITIAL_CASH_BILLS = [
  {
    id: 'BILL-101',
    patientId: 'P001',
    patientName: 'CLAUDIA KAMILI KOMBE',
    fileNumber: 'FAH-2025-00892',
    category: 'pharmacy',
    type: 'Pharmacy Prescription',
    amount: 84000,
    status: 'Pending',
    createdAt: '10:15 AM',
    items: [
      { name: 'Artesunate IV 60mg Injection (Vials)', qty: 3, unitPrice: 15000, amount: 45000 },
      { name: 'Paracetamol IV Infusion 100ml', qty: 2, unitPrice: 7000, amount: 14000 },
      { name: 'Ringer Lactate IV Infusion 500ml', qty: 5, unitPrice: 5000, amount: 25000 }
    ]
  },
  {
    id: 'BILL-102',
    patientId: 'P003',
    patientName: 'RASHID BAKARI OMARI',
    fileNumber: 'FAH-2025-00714',
    category: 'services',
    type: 'Laboratory & Diagnostics',
    amount: 38000,
    status: 'Pending',
    createdAt: '10:28 AM',
    items: [
      { name: 'Full Blood Picture (FBP) with Diff', qty: 1, unitPrice: 15000, amount: 15000 },
      { name: 'Serum Creatinine & BUN', qty: 1, unitPrice: 18000, amount: 18000 },
      { name: 'Random Blood Glucose (RBG)', qty: 1, unitPrice: 5000, amount: 5000 }
    ]
  },
  {
    id: 'BILL-103',
    patientId: 'P005',
    patientName: 'MENDY OBLAK KAHN',
    fileNumber: 'FAH-2025-00994',
    category: 'pharmacy',
    type: 'Pharmacy Prescription',
    amount: 32500,
    status: 'Pending',
    createdAt: '10:45 AM',
    items: [
      { name: 'Amoxicillin-Clavulanic Acid 625mg', qty: 14, unitPrice: 1500, amount: 21000 },
      { name: 'Ibuprofen 400mg Tabs', qty: 15, unitPrice: 500, amount: 7500 },
      { name: 'Cetirizine 10mg Tabs', qty: 10, unitPrice: 400, amount: 4000 }
    ]
  },
  {
    id: 'BILL-104',
    patientId: 'P002',
    patientName: 'AMINA SALUM SAID',
    fileNumber: 'FAH-2025-00910',
    category: 'services',
    type: 'Radiology Imaging',
    amount: 45000,
    status: 'Paid',
    createdAt: '09:20 AM',
    paidAt: '09:35 AM',
    paymentMethod: 'Lipa na M-Pesa',
    refNo: 'MPESA-99A8172',
    items: [
      { name: 'Abdominal Ultrasound 2D Scan', qty: 1, unitPrice: 45000, amount: 45000 }
    ]
  }
];

export default function CashierModule({
  onOpenPatientFile,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('pharmacy'); // pharmacy, services, pos_billing, shift_closing
  const [bills, setBills] = useState(INITIAL_CASH_BILLS);
  const [selectedBillId, setSelectedBillId] = useState(INITIAL_CASH_BILLS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [refNumber, setRefNumber] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const selectedBill = bills.find(b => b.id === selectedBillId) || bills[0];

  const handleProcessPayment = (e) => {
    e.preventDefault();
    if (!selectedBill) return;
    const updated = bills.map(b =>
      b.id === selectedBill.id
        ? { ...b, status: 'Paid', paidAt: new Date().toLocaleTimeString(), paymentMethod, refNo: refNumber || 'CASH-REC-' + Math.floor(Math.random() * 8999 + 1000) }
        : b
    );
    setBills(updated);
    triggerToast(`Payment of TZS ${selectedBill.amount.toLocaleString()} received via ${paymentMethod}. Electronic receipt issued.`);
    setRefNumber('');
  };

  const filteredBills = bills.filter(b => {
    const q = searchQuery.toLowerCase();
    const matchSearch = b.patientName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
    if (!matchSearch) return false;
    if (activeTab === 'pharmacy') return b.category === 'pharmacy';
    if (activeTab === 'services') return b.category === 'services';
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Cashier & Point of Sale (POS)</h1>
          <p className="text-xs text-gray-500 font-normal">Revenue collection, cash/mobile money settlements, and receipt generation</p>
        </div>
      </div>

      {/* Main Tab Rail: Thicker rectangular tabs */}
      <div className="main-tab-rail">
        {[
          { id: 'pharmacy', label: 'Pharmacy Prescriptions' },
          { id: 'services', label: 'Lab & Clinical Services' },
          { id: 'pos_billing', label: 'Direct POS Billing' },
          { id: 'shift_closing', label: 'Daily Shift Balance' }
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

      {/* Main 2-Column Working Layout */}
      {(activeTab === 'pharmacy' || activeTab === 'services') && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Left Column: Bills Queue */}
          <div className="bg-white rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-semibold text-gray-900">Invoices</span>
              <span className="text-[10px] text-gray-400 font-normal">{filteredBills.length} bills</span>
            </div>

            <div className="space-y-2">
              {filteredBills.map(b => {
                const isSelected = selectedBill?.id === b.id;
                return (
                  <div
                    key={b.id}
                    onClick={() => setSelectedBillId(b.id)}
                    className={`p-3 rounded-xl cursor-pointer transition ${
                      isSelected
                        ? 'bg-[#eef4ff] text-[#2a52be]'
                        : 'bg-[#f0f3f8] hover:bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-mono font-medium">{b.id}</span>
                      <span className={`px-2 py-0.2 rounded-full text-[9px] font-normal ${
                        b.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                      }`}>
                        {b.status}
                      </span>
                    </div>
                    <div className="font-medium text-xs truncate">{b.patientName}</div>
                    <div className="text-xs font-medium text-gray-900 mt-1">
                      <span className="text-[10px] font-normal text-gray-500 mr-1">TZS</span>
                      {b.amount.toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 2 Columns: Payment Settlement Desk */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
            {selectedBill ? (
              <div>
                {/* Bill Header */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900">{selectedBill.patientName}</h2>
                    <p className="text-xs text-gray-400 font-normal">
                      Invoice: <span className="font-mono text-gray-700">{selectedBill.id}</span> &bull; {selectedBill.type} &bull; Time: {selectedBill.createdAt}
                    </p>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedBill.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                  }`}>
                    {selectedBill.status === 'Paid' ? `Paid via ${selectedBill.paymentMethod}` : 'Awaiting Payment'}
                  </span>
                </div>

                {/* Items Breakdown Table */}
                <div className="mt-4 overflow-x-auto rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                      <tr>
                        <th className="py-2.5 px-3">Item / Service Name</th>
                        <th className="py-2.5 px-3">Qty</th>
                        <th className="py-2.5 px-3">Unit Price (TZS)</th>
                        <th className="py-2.5 px-3 text-right">Amount (TZS)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedBill.items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 font-medium text-gray-800">{item.name}</td>
                          <td className="py-2.5 px-3 text-gray-600">{item.qty}</td>
                          <td className="py-2.5 px-3 font-mono text-gray-700">{item.unitPrice.toLocaleString()}</td>
                          <td className="py-2.5 px-3 font-mono text-right text-gray-900 font-medium">{item.amount.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Total Row */}
                <div className="p-3 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
                  <span className="text-xs text-gray-600 font-medium">Net Total Payable</span>
                  <span className="text-base font-semibold text-gray-900 font-mono">
                    TZS {selectedBill.amount.toLocaleString()}
                  </span>
                </div>

                {/* Payment Action or Receipt */}
                {selectedBill.status === 'Pending' ? (
                  <form onSubmit={handleProcessPayment} className="space-y-3 pt-2 text-xs">
                    <div className="text-xs font-medium text-gray-800">Select Tender Payment Method</div>

                    {/* In-Container Payment Method Tabs (Rectangular Segmented Control) */}
                    <div className="tab-container w-full grid grid-cols-2 sm:grid-cols-4 gap-1 p-1">
                      {['Cash', 'Lipa na M-Pesa', 'Airtel Money', 'CRDB Bank POS'].map(method => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={paymentMethod === method ? 'tab-btn-active justify-center text-center' : 'tab-btn-inactive justify-center text-center'}
                        >
                          {method}
                        </button>
                      ))}
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-1">Receipt / Transaction Reference (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. QXA882109 or Cash receipt number"
                        value={refNumber}
                        onChange={(e) => setRefNumber(e.target.value)}
                        className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-xs font-mono"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white font-medium rounded-lg transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Confirm payment & print receipt</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-4 bg-emerald-50 rounded-xl flex items-center justify-between text-xs text-emerald-900">
                    <div>
                      <div className="font-semibold">Payment Completed</div>
                      <div className="text-[11px] text-emerald-700 mt-0.5">
                        Ref: {selectedBill.refNo} &bull; Cleared on {selectedBill.paidAt}
                      </div>
                    </div>
                    <button
                      onClick={() => triggerToast(`Receipt #${selectedBill.refNo} sent to printer.`)}
                      className="px-3.5 py-1.5 bg-white text-emerald-900 font-medium rounded-lg flex items-center gap-1.5 shadow-2xs hover:bg-emerald-100 transition"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print receipt</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400 text-xs">
                Select an invoice to process payment.
              </div>
            )}
          </div>

        </div>
      )}

      {/* POS BILLING */}
      {activeTab === 'pos_billing' && (
        <div className="bg-white rounded-2xl p-5 w-full space-y-3 text-xs">
          <div className="text-sm font-semibold text-gray-900">Direct Over-the-Counter POS Sale</div>
          <p className="text-xs text-gray-400 font-normal">Immediate direct service billing without prior consultation appointment</p>
          
          <div className="space-y-2 pt-2">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Customer / Walk-in Name</label>
              <input type="text" placeholder="Walk-in Client" className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs" />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1">Service / Consumable</label>
              <select className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs">
                <option>Medical Certificate - TZS 20,000</option>
                <option>Vaccination Yellow Fever - TZS 35,000</option>
                <option>First Aid Dressing Pack - TZS 10,000</option>
              </select>
            </div>
          </div>
<div className="flex justify-end">
          <button
            onClick={() => triggerToast("POS Sale completed and receipt generated.")}
            className="px-4 py-2 bg-[#2a52be] text-white text-xs rounded-xl font-normal mt-2"
          >
            Bill & Collect
            </button>
            </div>
        </div>
      )}

      {/* SHIFT CLOSING */}
      {activeTab === 'shift_closing' && (
        <div className="bg-white rounded-2xl p-5 w-full space-y-4 text-md">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Cashier Daily Shift Balance</h2>
            <p className="text-xs text-gray-400 font-normal">End-of-shift reconciliation and physical cash handover</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-400 block font-normal">Cash in Drawer</span>
              <span className="text-sm font-semibold text-gray-900 font-mono">TZS 284,000</span>
            </div>
            <div className="p-3 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-400 block font-normal">M-Pesa / Mobile</span>
              <span className="text-sm font-semibold text-gray-900 font-mono">TZS 156,000</span>
            </div>
            <div className="p-3 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-400 block font-normal">Total Shift Revenue</span>
              <span className="text-sm font-semibold text-emerald-700 font-mono">TZS 440,000</span>
            </div>
          </div>
<div className="flex justify-end">
          <button
            onClick={() => triggerToast("Shift closed. Z-Report printed and supervisor notified.")}
            className="px-4 py-2 bg-[#2a52be] text-white rounded-xl text-xs font-normal"
          >
            Close shift & Print Z-Report
            </button>
            </div>
        </div>
      )}

    </div>
  );
}
