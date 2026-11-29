import React, { useState } from 'react';
import {
  Package,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Search,
  ShoppingCart,
  Send
} from 'lucide-react';

const INITIAL_STOCK = [
  { id: 'STK-001', name: 'Paracetamol 500mg Tabs', category: 'Pharmacy', unit: 'Tabs', onHand: 2500, minStock: 500, unitCost: 50, supplier: 'Zenith Pharma Ltd', status: 'In Stock' },
  { id: 'STK-002', name: 'Artesunate IV 60mg Vials', category: 'Pharmacy', unit: 'Vials', onHand: 48, minStock: 20, unitCost: 15000, supplier: 'Pfizer EA', status: 'In Stock' },
  { id: 'STK-003', name: 'Surgical Gloves (Size 7.5)', category: 'Consumables', unit: 'Pairs', onHand: 150, minStock: 100, unitCost: 600, supplier: 'MedSupply EA', status: 'In Stock' },
  { id: 'STK-004', name: 'Amoxicillin 500mg Caps', category: 'Pharmacy', unit: 'Caps', onHand: 60, minStock: 200, unitCost: 150, supplier: 'Zenith Pharma Ltd', status: 'Low Stock' },
  { id: 'STK-005', name: 'IV Cannula 20G (Pink)', category: 'Consumables', unit: 'Pieces', onHand: 0, minStock: 50, unitCost: 1200, supplier: 'MedSupply EA', status: 'Out of Stock' },
  { id: 'STK-006', name: 'Blood Grouping Antisera (A, B, D)', category: 'Laboratory', unit: 'Kit', onHand: 8, minStock: 5, unitCost: 35000, supplier: 'LabEquip Tz', status: 'In Stock' }
];

export default function InventoryPurchasingModule({
  showToast
}) {
  const [stockList, setStockList] = useState(INITIAL_STOCK);
  const [activeTab, setActiveTab] = useState('stock'); // stock, requisitions, po
  const [searchQuery, setSearchQuery] = useState('');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const filteredStock = stockList.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Stores, Stock & Purchasing</h1>
          <p className="text-xs text-gray-500 font-normal">Hospital inventory movements, departmental requisitions, and purchase orders</p>
        </div>

        <button
          onClick={() => triggerToast("New stock item dialog")}
          className="px-3.5 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-semibold rounded-xl transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New stock item</span>
        </button>
      </div>

      {/* Main Tab Rail */}
      <div className="flex items-center justify-between flex-wrap gap-2 bg-white rounded-2xl">
        <div className="main-tab-rail flex-1">
          {[
            { id: 'stock', label: `Stock Balances (${stockList.length})` },
            { id: 'requisitions', label: 'Department Requisitions' },
            { id: 'po', label: 'Purchase Orders' }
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

        <div className="relative pr-1">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search stock..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-[#f0f3f8] text-gray-700 placeholder-gray-400 rounded-lg border-0 outline-none"
          />
        </div>
      </div>

      {/* TAB 1: STOCK BALANCES */}
      {activeTab === 'stock' && (
        <div className="bg-white rounded-2xl  space-y-3 md:h-[80vh]">
          <div className="overflow-x-auto rounded-xl">
            <table className="w-full text-left text-md">
              <thead className="bg-[#eaf2ff] text-gray-600 font-medium">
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
                {filteredStock.map(s => (
                  <tr key={s.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-800">{s.id}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{s.name}</td>
                    <td className="py-2.5 px-3 text-gray-600">{s.category}</td>
                    <td className="py-2.5 px-3 font-mono font-medium text-gray-900">{s.onHand} {s.unit}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-500">{s.minStock} {s.unit}</td>
                    <td className="py-2.5 px-3 text-gray-600">{s.supplier}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${
                        s.status === 'In Stock'
                          ? 'bg-emerald-50 text-emerald-700'
                          : s.status === 'Low Stock'
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-rose-50 text-rose-800'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => triggerToast(`Reorder requested for ${s.name}`)}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Reorder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: REQUISITIONS */}
      {activeTab === 'requisitions' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Department Store Requisitions</h2>
              <p className="text-xs text-gray-400 font-normal">Internal supply requests between wards, pharmacy, and main store</p>
            </div>
            <button
              onClick={() => triggerToast("New store requisition request filed.")}
              className="px-3 py-1.5 bg-[#2a52be] text-white rounded-xl text-xs font-semibold"
            >
               Create Requisition
            </button>
          </div>

          <div className="space-y-2 pt-2">
            {[
              { dept: 'Operating Theatre', item: 'Surgical Gloves & Gauze Pack', qty: '50 packs', status: 'Pending Approval', date: '2026-11-28' },
              { dept: 'Nurse Station OPD', item: 'Alcohol Swabs & Paracetamol', qty: '200 tabs', status: 'Issued / Cleared', date: '2026-11-27' }
            ].map((r, i) => (
              <div key={i} className="p-3 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">{r.dept} &bull; {r.item}</div>
                  <div className="text-[11px] text-gray-400">Qty: {r.qty} &bull; Date: {r.date}</div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-normal ${
                  r.status.includes('Issued') ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                }`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PURCHASE ORDERS */}
      {activeTab === 'po' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 text-xs">
          <div>
            <h2 className="text-sm font-semibold text-gray-900">Supplier Purchase Orders (LPO)</h2>
            <p className="text-xs text-gray-400 font-normal">External procurement orders with Medical Stores Department (MSD) and private vendors</p>
          </div>

          <div className="p-4 bg-[#f0f3f8] rounded-xl flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">PO-2026-081 &bull; MSD Tanzania</div>
              <div className="text-[11px] text-gray-400">Antimalarial IVs & Antibiotic Ampoules &bull; TZS 4,200,000</div>
            </div>
            <button
              onClick={() => triggerToast("PO status checked with supplier.")}
              className="px-3 py-1.5 bg-white text-gray-700 rounded-lg shadow-2xs font-normal"
            >
              View Order
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
