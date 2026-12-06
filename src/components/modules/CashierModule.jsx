import React, { useState, useMemo } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Receipt,
  Eye,
  Printer,
  Search,
  DollarSign,
  Clock,
  X,
  ChevronDown
} from 'lucide-react';

function CustomDropdown({ value, options, onChange, className = '', menuClassName = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className={`${className} flex items-center justify-between gap-2`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="truncate">{selected?.label || value}</span>
        <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-[60] mt-1 min-w-full w-max max-w-64 max-h-60 overflow-y-auto rounded-lg bg-white p-1 shadow-lg ring-1 ring-black/5 ${menuClassName}`}
        >
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === value}
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-xs rounded-md transition ${
                option.value === value
                  ? 'bg-[#eef4ff] text-[#2a52be] font-medium'
                  : 'text-gray-700 hover:bg-[#f0f3f8]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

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
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modal for bill settlement
  const [activeBill, setActiveBill] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [refNumber, setRefNumber] = useState('');

  // Direct POS state
  const [posClient, setPosClient] = useState('');
  const [posService, setPosService] = useState('Medical Certificate - TZS 20,000');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const pendingBills = bills.filter((b) => b.status === 'Pending');
    const paidBills = bills.filter((b) => b.status === 'Paid');
    const collectedTotal = paidBills.reduce((sum, b) => sum + b.amount, 0);
    const pendingTotal = pendingBills.reduce((sum, b) => sum + b.amount, 0);
    return {
      pendingCount: pendingBills.length,
      paidCount: paidBills.length,
      collectedTotal,
      pendingTotal
    };
  }, [bills]);

  const filteredBills = useMemo(() => {
    return bills.filter((b) => {
      if (activeTab === 'pharmacy' && b.category !== 'pharmacy') return false;
      if (activeTab === 'services' && b.category !== 'services') return false;
      if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          b.patientName.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          b.fileNumber.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [bills, activeTab, statusFilter, searchQuery]);

  const openBillModal = (bill) => {
    setActiveBill(bill);
    setPaymentMethod(bill.paymentMethod || 'Cash');
    setRefNumber('');
  };

  const handleProcessPayment = (e) => {
    e.preventDefault();
    if (!activeBill) return;
    const paidRef = refNumber.trim() || `CASH-REC-${Math.floor(Math.random() * 8999 + 1000)}`;
    const updatedBill = {
      ...activeBill,
      status: 'Paid',
      paidAt: new Date().toLocaleTimeString(),
      paymentMethod,
      refNo: paidRef
    };
    setBills((prev) => prev.map((b) => (b.id === activeBill.id ? updatedBill : b)));
    setActiveBill(updatedBill);
    setRefNumber('');
    triggerToast(
      `Payment of TZS ${activeBill.amount.toLocaleString()} received via ${paymentMethod}. Electronic receipt issued.`
    );
  };

  const handleDirectPosSubmit = (e) => {
    e.preventDefault();
    const clientName = (posClient.trim() || 'WALK-IN CLIENT').toUpperCase();
    const amount = posService.includes('35,000')
      ? 35000
      : posService.includes('10,000')
        ? 10000
        : 20000;
    const nextNum = bills.length + 101;
    const created = {
      id: `BILL-${nextNum}`,
      patientId: `WALK-${nextNum}`,
      patientName: clientName,
      fileNumber: 'DIRECT-POS',
      category: 'services',
      type: 'Direct POS Sale',
      amount,
      status: 'Paid',
      createdAt: new Date().toLocaleTimeString(),
      paidAt: new Date().toLocaleTimeString(),
      paymentMethod: 'Cash',
      refNo: `POS-${Math.floor(Math.random() * 8999 + 1000)}`,
      items: [{ name: posService.split(' - ')[0], qty: 1, unitPrice: amount, amount }]
    };
    setBills([created, ...bills]);
    setPosClient('');
    triggerToast(`POS Sale completed for ${clientName}. Receipt ${created.refNo} generated.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
            Cashier &amp; Point of Sale (POS)
          </h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Revenue collection, cash and mobile money settlements, and receipt generation
          </p>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pending bills</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.pendingCount}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Awaiting settlement</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Receipt className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Paid receipts</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.paidCount}</div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Cleared invoices</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Collected revenue</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900 font-mono">
              TZS {kpis.collectedTotal.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-600 font-normal mt-1">Cash + Mobile + POS</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Pending value</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900 font-mono">
              TZS {kpis.pendingTotal.toLocaleString()}
            </div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Open patient balances</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'pharmacy', label: 'Pharmacy Prescriptions' },
          { id: 'services', label: 'Lab & Clinical Services' },
          { id: 'pos_billing', label: 'Direct POS Billing' },
          { id: 'shift_closing', label: 'Daily Shift Balance' }
        ].map((tab) => (
          <button
            type="button"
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

      {/* TAB 1 & 2: INVOICE TABLES */}
      {(activeTab === 'pharmacy' || activeTab === 'services') && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="tab-container">
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'Pending', label: 'Pending' },
                  { id: 'Paid', label: 'Paid' }
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setStatusFilter(opt.id)}
                    className={statusFilter === opt.id ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search patient, invoice ID, file..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-60 sm:w-72"
                />
              </div>
            </div>

            <span className="text-xs text-gray-500">Click any invoice row to collect payment or print receipt</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Invoice ID</th>
                  <th className="py-2.5 px-3">Patient Name</th>
                  <th className="py-2.5 px-3">File Number</th>
                  <th className="py-2.5 px-3">Bill Type</th>
                  <th className="py-2.5 px-3">Time</th>
                  <th className="py-2.5 px-3">Amount (TZS)</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredBills.map((b) => (
                  <tr
                    key={b.id}
                    onClick={() => openBillModal(b)}
                    className="hover:bg-[#f8fafd] transition cursor-pointer"
                  >
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{b.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{b.patientName}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{b.fileNumber}</td>
                    <td className="py-2.5 px-3 text-gray-700">{b.type}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{b.createdAt}</td>
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-900">
                      {b.amount.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          b.status === 'Paid'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openBillModal(b);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        {b.status === 'Paid' ? 'Receipt' : 'Settle'}
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredBills.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      No matching invoices found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: DIRECT POS BILLING */}
      {activeTab === 'pos_billing' && (
        <form onSubmit={handleDirectPosSubmit} className="bg-white rounded-2xl p-6 w-full space-y-5 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Direct Over-the-Counter POS Sale</h2>
            <p className="text-xs text-gray-500 font-normal mt-0.5">
              Immediate direct service billing without prior consultation appointment
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                Customer / Walk-in Name
              </label>
              <input
                type="text"
                placeholder="Walk-in Client"
                value={posClient}
                onChange={(e) => setPosClient(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                Service / Consumable
              </label>
              <CustomDropdown
                value={posService}
                onChange={setPosService}
                options={[
                  { value: 'Medical Certificate - TZS 20,000', label: 'Medical Certificate - TZS 20,000' },
                  { value: 'Vaccination Yellow Fever - TZS 35,000', label: 'Vaccination Yellow Fever - TZS 35,000' },
                  { value: 'First Aid Dressing Pack - TZS 10,000', label: 'First Aid Dressing Pack - TZS 10,000' }
                ]}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs rounded-xl font-normal"
            >
              Bill &amp; Collect
            </button>
          </div>
        </form>
      )}

      {/* TAB 4: SHIFT CLOSING */}
      {activeTab === 'shift_closing' && (
        <div className="bg-white rounded-2xl p-6 w-full space-y-5 text-md">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Cashier Daily Shift Balance</h2>
            <p className="text-xs text-gray-500 font-normal mt-0.5">
              End-of-shift reconciliation and physical cash handover
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-500 block font-normal uppercase">Cash in Drawer</span>
              <span className="text-base font-semibold text-gray-900 font-mono mt-1 block">TZS 284,000</span>
            </div>
            <div className="p-4 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-500 block font-normal uppercase">M-Pesa / Mobile</span>
              <span className="text-base font-semibold text-gray-900 font-mono mt-1 block">TZS 156,000</span>
            </div>
            <div className="p-4 bg-[#f0f3f8] rounded-xl">
              <span className="text-[10px] text-gray-500 block font-normal uppercase">Total Shift Revenue</span>
              <span className="text-base font-semibold text-emerald-700 font-mono mt-1 block">TZS 440,000</span>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => triggerToast('Shift closed. Z-Report printed and supervisor notified.')}
              className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs font-normal"
            >
              Close shift &amp; Print Z-Report
            </button>
          </div>
        </div>
      )}

      {/* POPUP MODAL: INVOICE SETTLEMENT & RECEIPT */}
      {activeBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activeBill.patientName}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Invoice {activeBill.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activeBill.status === 'Paid'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {activeBill.status === 'Paid' ? `Paid via ${activeBill.paymentMethod}` : 'Awaiting Payment'}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveBill(null)}
                  className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean 4-column Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Invoice ID</div>
                <div className="font-mono text-gray-900 mt-0.5">{activeBill.id}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">File Number</div>
                <div className="font-mono text-gray-800 mt-0.5">{activeBill.fileNumber}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Bill Type</div>
                <div className="text-gray-800 mt-0.5">{activeBill.type}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Created At</div>
                <div className="font-mono text-gray-800 mt-0.5">{activeBill.createdAt}</div>
              </div>
            </div>

            {/* Items Breakdown Table */}
            <div className="bg-white rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-md">
                <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                  <tr>
                    <th className="py-2.5 px-3">Item / Service Name</th>
                    <th className="py-2.5 px-3">Qty</th>
                    <th className="py-2.5 px-3">Unit Price (TZS)</th>
                    <th className="py-2.5 px-3 text-right">Amount (TZS)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {activeBill.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 font-medium text-gray-900">{item.name}</td>
                      <td className="py-2.5 px-3 text-gray-600">{item.qty}</td>
                      <td className="py-2.5 px-3 font-mono text-gray-700">{item.unitPrice.toLocaleString()}</td>
                      <td className="py-2.5 px-3 font-mono text-right text-gray-900 font-medium">
                        {item.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Row */}
            <div className="p-4 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
              <span className="text-xs text-gray-700 font-medium">Net Total Payable</span>
              <span className="text-base font-semibold text-gray-900 font-mono">
                TZS {activeBill.amount.toLocaleString()}
              </span>
            </div>

            {/* Payment Action or Receipt */}
            {activeBill.status === 'Pending' ? (
              <form onSubmit={handleProcessPayment} className="space-y-4 text-xs">
                <div className="text-xs font-medium text-gray-800">Select Tender Payment Method</div>

                <div className="tab-container w-full grid grid-cols-2 sm:grid-cols-4 gap-1 p-1">
                  {['Cash', 'Lipa na M-Pesa', 'Airtel Money', 'CRDB Bank POS'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={
                        paymentMethod === method
                          ? 'tab-btn-active justify-center text-center'
                          : 'tab-btn-inactive justify-center text-center'
                      }
                    >
                      {method}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                    Receipt / Transaction Reference (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. QXA882109 or Cash receipt number"
                    value={refNumber}
                    onChange={(e) => setRefNumber(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <div>
                    {onOpenPatientFile && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenPatientFile({ full_name: activeBill.patientName, fileNumber: activeBill.fileNumber })
                        }
                        className="px-3.5 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-700 rounded-xl flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Patient file</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white font-medium rounded-xl transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm payment &amp; print receipt</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-4 bg-emerald-50 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-900">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-[10px] text-emerald-700 uppercase">Receipt Reference</div>
                    <div className="font-mono font-semibold mt-0.5">{activeBill.refNo}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-emerald-700 uppercase">Cleared At</div>
                    <div className="font-mono mt-0.5">{activeBill.paidAt}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => triggerToast(`Receipt #${activeBill.refNo} sent to printer.`)}
                  className="px-4 py-2 bg-white text-emerald-900 font-medium rounded-xl flex items-center gap-1.5 hover:bg-emerald-100 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print receipt</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
