import React, { useState, useMemo } from 'react';
import {
  Package,
  AlertTriangle,
  Plus,
  Search,
  ShoppingCart,
  ClipboardList,
  ChevronDown,
  X,
  CheckCircle2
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

const INITIAL_STOCK = [
  { id: 'STK-001', name: 'Paracetamol 500mg Tabs', category: 'Pharmacy', unit: 'Tabs', onHand: 2500, minStock: 500, unitCost: 50, supplier: 'Zenith Pharma Ltd', status: 'In Stock' },
  { id: 'STK-002', name: 'Artesunate IV 60mg Vials', category: 'Pharmacy', unit: 'Vials', onHand: 48, minStock: 20, unitCost: 15000, supplier: 'Pfizer EA', status: 'In Stock' },
  { id: 'STK-003', name: 'Surgical Gloves (Size 7.5)', category: 'Consumables', unit: 'Pairs', onHand: 150, minStock: 100, unitCost: 600, supplier: 'MedSupply EA', status: 'In Stock' },
  { id: 'STK-004', name: 'Amoxicillin 500mg Caps', category: 'Pharmacy', unit: 'Caps', onHand: 60, minStock: 200, unitCost: 150, supplier: 'Zenith Pharma Ltd', status: 'Low Stock' },
  { id: 'STK-005', name: 'IV Cannula 20G (Pink)', category: 'Consumables', unit: 'Pieces', onHand: 0, minStock: 50, unitCost: 1200, supplier: 'MedSupply EA', status: 'Out of Stock' },
  { id: 'STK-006', name: 'Blood Grouping Antisera (A, B, D)', category: 'Laboratory', unit: 'Kit', onHand: 8, minStock: 5, unitCost: 35000, supplier: 'LabEquip Tz', status: 'In Stock' }
];

const INITIAL_REQUISITIONS = [
  { id: 'REQ-011', dept: 'Operating Theatre', item: 'Surgical Gloves & Gauze Pack', qty: '50 packs', requestedBy: 'Sr. Angela Mwita', status: 'Pending Approval', date: '2026-11-28' },
  { id: 'REQ-010', dept: 'Nurse Station OPD', item: 'Alcohol Swabs & Paracetamol', qty: '200 tabs', requestedBy: 'Sr. Nengepeta Mtawa', status: 'Issued / Cleared', date: '2026-11-27' }
];

const INITIAL_POS = [
  { id: 'PO-2026-081', supplier: 'MSD Tanzania', items: 'Antimalarial IVs & Antibiotic Ampoules', total: 4200000, date: '2026-11-28', status: 'Dispatched' },
  { id: 'PO-2026-080', supplier: 'LabEquip Tz', items: 'EDTA Vacutainers & Giemsa Stain', total: 850000, date: '2026-11-25', status: 'Received' }
];

export default function InventoryPurchasingModule({
  showToast
}) {
  const [stockList, setStockList] = useState(INITIAL_STOCK);
  const [requisitions, setRequisitions] = useState(INITIAL_REQUISITIONS);
  const [purchaseOrders, setPurchaseOrders] = useState(INITIAL_POS);

  const [activeTab, setActiveTab] = useState('stock'); // stock, requisitions, po
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Popup Modals
  const [activeStockItem, setActiveStockItem] = useState(null);
  const [restockQty, setRestockQty] = useState('');
  const [activeReq, setActiveReq] = useState(null);
  const [activePO, setActivePO] = useState(null);

  // New Stock Item Modal
  const [showNewStockModal, setShowNewStockModal] = useState(false);
  const [newStockForm, setNewStockForm] = useState({
    name: '',
    category: 'Pharmacy',
    unit: 'Pieces',
    onHand: '',
    minStock: '50',
    unitCost: '',
    supplier: 'Zenith Pharma Ltd'
  });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const kpis = useMemo(() => {
    const total = stockList.length;
    const lowStock = stockList.filter((s) => s.status === 'Low Stock').length;
    const outOfStock = stockList.filter((s) => s.status === 'Out of Stock').length;
    const openReqs = requisitions.filter((r) => r.status.includes('Pending')).length;
    return { total, lowStock, outOfStock, openReqs };
  }, [stockList, requisitions]);

  const filteredStock = useMemo(() => {
    return stockList.filter((s) => {
      if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (categoryFilter !== 'ALL' && s.category !== categoryFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.supplier.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [stockList, statusFilter, categoryFilter, searchQuery]);

  const openStockModal = (item) => {
    setActiveStockItem(item);
    setRestockQty('');
  };

  const handleApplyRestock = (e) => {
    e.preventDefault();
    if (!activeStockItem) return;
    const addQty = Number(restockQty);
    if (!addQty || addQty <= 0) return;
    const nextOnHand = activeStockItem.onHand + addQty;
    const nextStatus =
      nextOnHand === 0 ? 'Out of Stock' : nextOnHand < activeStockItem.minStock ? 'Low Stock' : 'In Stock';
    const updated = { ...activeStockItem, onHand: nextOnHand, status: nextStatus };
    setStockList((prev) => prev.map((s) => (s.id === activeStockItem.id ? updated : s)));
    setActiveStockItem(updated);
    setRestockQty('');
    triggerToast(`Added ${addQty} ${activeStockItem.unit} to ${activeStockItem.name}.`);
  };

  const handleReorderPO = (item) => {
    const nextNum = String(purchaseOrders.length + 82).padStart(3, '0');
    const createdPO = {
      id: `PO-2026-${nextNum}`,
      supplier: item.supplier,
      items: `${item.name} (Reorder x${Math.max(item.minStock * 2, 100)} ${item.unit})`,
      total: Math.max(item.minStock * 2, 100) * item.unitCost,
      date: new Date().toISOString().slice(0, 10),
      status: 'Ordered'
    };
    setPurchaseOrders([createdPO, ...purchaseOrders]);
    setActiveStockItem(null);
    triggerToast(`Purchase Order ${createdPO.id} created for ${item.name}.`);
  };

  const handleCreateStockItem = (e) => {
    e.preventDefault();
    if (!newStockForm.name.trim()) return;
    const onHand = Number(newStockForm.onHand) || 0;
    const minStock = Number(newStockForm.minStock) || 50;
    const status = onHand === 0 ? 'Out of Stock' : onHand < minStock ? 'Low Stock' : 'In Stock';
    const nextNum = String(stockList.length + 1).padStart(3, '0');
    const created = {
      id: `STK-${nextNum}`,
      name: newStockForm.name.trim(),
      category: newStockForm.category,
      unit: newStockForm.unit.trim() || 'Pieces',
      onHand,
      minStock,
      unitCost: Number(newStockForm.unitCost) || 1000,
      supplier: newStockForm.supplier.trim() || 'Zenith Pharma Ltd',
      status
    };
    setStockList([created, ...stockList]);
    setShowNewStockModal(false);
    setNewStockForm({
      name: '',
      category: 'Pharmacy',
      unit: 'Pieces',
      onHand: '',
      minStock: '50',
      unitCost: '',
      supplier: 'Zenith Pharma Ltd'
    });
    triggerToast(`Added ${created.name} (${created.id}) to store inventory.`);
  };

  const handleIssueRequisition = (req) => {
    const updated = { ...req, status: 'Issued / Cleared' };
    setRequisitions((prev) => prev.map((r) => (r.id === req.id ? updated : r)));
    setActiveReq(updated);
    triggerToast(`Requisition ${req.id} issued to ${req.dept}.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Stores, Stock &amp; Purchasing</h1>
          <p className="text-xs text-gray-500 font-normal mt-0.5">
            Hospital inventory balances, departmental requisitions, and supplier purchase orders
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewStockModal(true)}
          className="px-4 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New stock item</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Total stock SKUs</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.total}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Tracked store items</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#fff7ed] text-amber-700 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Low stock alerts</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.lowStock}</div>
            <div className="text-[11px] text-amber-700 font-normal mt-1">Below reorder point</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Out of stock</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.outOfStock}</div>
            <div className="text-[11px] text-rose-700 font-normal mt-1">Urgent procurement needed</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
              <ClipboardList className="w-4 h-4" />
            </div>
            <span className="text-xs text-gray-500 font-normal">Open requisitions</span>
          </div>
          <div className="mt-4">
            <div className="text-xl font-semibold text-gray-900">{kpis.openReqs}</div>
            <div className="text-[11px] text-gray-500 font-normal mt-1">Pending store issue</div>
          </div>
        </div>
      </div>

      {/* Main Tab Rail */}
      <div className="main-tab-rail">
        {[
          { id: 'stock', label: `Stock Balances (${stockList.length})` },
          { id: 'requisitions', label: `Department Requisitions (${requisitions.length})` },
          { id: 'po', label: `Purchase Orders (${purchaseOrders.length})` }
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

      {/* TAB 1: STOCK BALANCES */}
      {activeTab === 'stock' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="tab-container">
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'In Stock', label: 'In Stock' },
                  { id: 'Low Stock', label: 'Low Stock' },
                  { id: 'Out of Stock', label: 'Out of Stock' }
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
                  placeholder="Search item, code, supplier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-56 sm:w-64"
                />
              </div>

              <CustomDropdown
                value={categoryFilter}
                onChange={setCategoryFilter}
                options={[
                  { value: 'ALL', label: 'All Categories' },
                  { value: 'Pharmacy', label: 'Pharmacy' },
                  { value: 'Consumables', label: 'Consumables' },
                  { value: 'Laboratory', label: 'Laboratory' }
                ]}
                className="w-40 px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <span className="text-xs text-gray-500">Click any item row to restock or create a PO</span>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Item Code</th>
                  <th className="py-2.5 px-3">Product Name</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">In Stock</th>
                  <th className="py-2.5 px-3">Reorder Point</th>
                  <th className="py-2.5 px-3">Supplier</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStock.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => openStockModal(s)}
                    className="hover:bg-[#f8fafd] transition cursor-pointer"
                  >
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{s.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{s.name}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                        {s.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-900">
                      {s.onHand} {s.unit}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">
                      {s.minStock} {s.unit}
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{s.supplier}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                          s.status === 'In Stock'
                            ? 'bg-emerald-50 text-emerald-700'
                            : s.status === 'Low Stock'
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-rose-50 text-rose-800'
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openStockModal(s);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredStock.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-gray-400">
                      No matching stock items found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: REQUISITIONS */}
      {activeTab === 'requisitions' && (
        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-md">
            <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
              <tr>
                <th className="py-2.5 px-3">Req ID</th>
                <th className="py-2.5 px-3">Department</th>
                <th className="py-2.5 px-3">Requested Items</th>
                <th className="py-2.5 px-3">Quantity</th>
                <th className="py-2.5 px-3">Requested By</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {requisitions.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => setActiveReq(r)}
                  className="hover:bg-[#f8fafd] transition cursor-pointer"
                >
                  <td className="py-2.5 px-3 font-mono text-gray-700">{r.id}</td>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{r.dept}</td>
                  <td className="py-2.5 px-3 text-gray-700">{r.item}</td>
                  <td className="py-2.5 px-3 font-mono text-gray-700">{r.qty}</td>
                  <td className="py-2.5 px-3 text-gray-700">{r.requestedBy}</td>
                  <td className="py-2.5 px-3 font-mono text-gray-500">{r.date}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                        r.status.includes('Issued')
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveReq(r);
                      }}
                      className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: PURCHASE ORDERS */}
      {activeTab === 'po' && (
        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-md">
            <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
              <tr>
                <th className="py-2.5 px-3">PO Number</th>
                <th className="py-2.5 px-3">Supplier</th>
                <th className="py-2.5 px-3">Order Description</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Total (TZS)</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {purchaseOrders.map((po) => (
                <tr
                  key={po.id}
                  onClick={() => setActivePO(po)}
                  className="hover:bg-[#f8fafd] transition cursor-pointer"
                >
                  <td className="py-2.5 px-3 font-mono font-medium text-gray-900">{po.id}</td>
                  <td className="py-2.5 px-3 font-medium text-gray-900">{po.supplier}</td>
                  <td className="py-2.5 px-3 text-gray-700">{po.items}</td>
                  <td className="py-2.5 px-3 font-mono text-gray-500">{po.date}</td>
                  <td className="py-2.5 px-3 font-mono text-gray-900">{po.total.toLocaleString()}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                        po.status === 'Received'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#eef4ff] text-[#2a52be]'
                      }`}
                    >
                      {po.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivePO(po);
                      }}
                      className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                    >
                      View order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* POPUP MODAL: STOCK ITEM DETAILS & RESTOCK */}
      {activeStockItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 space-y-5 overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100 gap-3">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activeStockItem.name}</h2>
                <p className="text-xs text-gray-500 mt-0.5">Item Code {activeStockItem.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStockItem(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Category</div>
                <div className="font-medium text-gray-900 mt-0.5">{activeStockItem.category}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">On Hand</div>
                <div className="font-mono font-semibold text-gray-900 mt-0.5">
                  {activeStockItem.onHand} {activeStockItem.unit}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Reorder Point</div>
                <div className="font-mono text-gray-800 mt-0.5">
                  {activeStockItem.minStock} {activeStockItem.unit}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Supplier</div>
                <div className="text-gray-800 mt-0.5">{activeStockItem.supplier}</div>
              </div>
            </div>

            <form onSubmit={handleApplyRestock} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium text-gray-600 mb-1.5">
                    Receive Stock Quantity ({activeStockItem.unit})
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter received quantity..."
                    value={restockQty}
                    onChange={(e) => setRestockQty(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#f0f3f8] hover:bg-gray-200 text-gray-800 rounded-xl transition font-medium"
                >
                  Add to stock
                </button>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => handleReorderPO(activeStockItem)}
                  className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl transition flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Create supplier PO</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POPUP MODAL: REQUISITION DETAILS */}
      {activeReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl p-6 space-y-5">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-base font-semibold text-gray-900">Requisition {activeReq.id}</h2>
                <p className="text-xs text-gray-500 mt-0.5">{activeReq.dept}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveReq(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Item Requested</div>
                <div className="font-medium text-gray-900 mt-0.5">{activeReq.item}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Quantity</div>
                <div className="font-mono text-gray-900 mt-0.5">{activeReq.qty}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Requested By</div>
                <div className="text-gray-800 mt-0.5">{activeReq.requestedBy}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Date</div>
                <div className="font-mono text-gray-800 mt-0.5">{activeReq.date}</div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveReq(null)}
                className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl text-xs"
              >
                Close
              </button>
              <button
                type="button"
                disabled={activeReq.status.includes('Issued')}
                onClick={() => handleIssueRequisition(activeReq)}
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] disabled:opacity-50 text-white rounded-xl text-xs flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{activeReq.status.includes('Issued') ? 'Already Issued' : 'Approve & Issue Stock'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP MODAL: PURCHASE ORDER DETAILS */}
      {activePO && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl p-6 space-y-5">
            <div className="flex items-start justify-between pb-3 border-b border-gray-100">
              <div>
                <h2 className="text-base font-semibold text-gray-900">Purchase Order {activePO.id}</h2>
                <p className="text-xs text-gray-500 mt-0.5">{activePO.supplier}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePO(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-[#f8fafd] p-4 rounded-xl text-xs">
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Order Items</div>
                <div className="font-medium text-gray-900 mt-0.5">{activePO.items}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Order Value</div>
                <div className="font-mono font-semibold text-gray-900 mt-0.5">
                  TZS {activePO.total.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Order Date</div>
                <div className="font-mono text-gray-800 mt-0.5">{activePO.date}</div>
              </div>
              <div>
                <div className="text-[10px] text-gray-500 uppercase">Status</div>
                <div className="font-medium text-[#2a52be] mt-0.5">{activePO.status}</div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActivePO(null)}
                className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setPurchaseOrders((prev) =>
                    prev.map((p) => (p.id === activePO.id ? { ...p, status: 'Received' } : p))
                  );
                  setActivePO(null);
                  triggerToast(`PO ${activePO.id} marked as received into main store.`);
                }}
                className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white rounded-xl text-xs"
              >
                Mark as Received
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: NEW STOCK ITEM */}
      {showNewStockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">New Stock Item</h2>
              <button
                type="button"
                onClick={() => setShowNewStockModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateStockItem} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ceftriaxone 1g Vial"
                  value={newStockForm.name}
                  onChange={(e) => setNewStockForm({ ...newStockForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Category</label>
                  <CustomDropdown
                    value={newStockForm.category}
                    onChange={(val) => setNewStockForm({ ...newStockForm, category: val })}
                    options={[
                      { value: 'Pharmacy', label: 'Pharmacy' },
                      { value: 'Consumables', label: 'Consumables' },
                      { value: 'Laboratory', label: 'Laboratory' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 border-0 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Unit</label>
                  <input
                    type="text"
                    placeholder="Vials, Tabs, Packs"
                    value={newStockForm.unit}
                    onChange={(e) => setNewStockForm({ ...newStockForm, unit: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Opening Stock</label>
                  <input
                    type="number"
                    placeholder="100"
                    value={newStockForm.onHand}
                    onChange={(e) => setNewStockForm({ ...newStockForm, onHand: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Reorder Point</label>
                  <input
                    type="number"
                    placeholder="50"
                    value={newStockForm.minStock}
                    onChange={(e) => setNewStockForm({ ...newStockForm, minStock: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewStockModal(false)}
                  className="px-4 py-2 bg-[#f0f3f8] text-gray-700 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2a52be] text-white rounded-xl hover:bg-[#2345a3]"
                >
                  Save stock item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
