import React, { useState } from 'react';
import {
  Users,
  Building,
  Shield,
  Key,
  Activity,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Server,
  Database,
  Lock,
  ChevronRight,
  Calendar,
  DollarSign,
  TrendingUp,
  FileText,
  UserCheck,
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

export default function AdminDashboard({
  users = [],
  departments = [],
  onAddNewUser,
  onSuperviseDepartment,
  onOpenPatientFile,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('overview'); // overview, user_mgmt, rbac_permissions, audit_trail, system_health
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [patientTrendPeriod, setPatientTrendPeriod] = useState('weekly');
  
  // User Management State with working demo list
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [userList, setUserList] = useState(users);
  const [newUserForm, setNewUserForm] = useState({
    name: '',
    role: 'Medical Doctor',
    department: 'DOCTORS',
    login: '',
    qualification: 'M.D / MBChB',
    registration: ''
  });

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserForm.name || !newUserForm.login) return;
    const created = {
      id: Date.now(),
      name: newUserForm.name,
      role: newUserForm.role,
      department: newUserForm.department,
      login: newUserForm.login,
      qualification: newUserForm.qualification,
      registration: newUserForm.registration || 'REG-PENDING',
      signature: `${newUserForm.name} (${newUserForm.qualification})`,
      hasSignature: true,
      status: 'Active'
    };
    setUserList([created, ...userList]);
    if (onAddNewUser) onAddNewUser(created);
    setShowAddUserModal(false);
    triggerToast(`Staff account created for ${created.name}`);
    setNewUserForm({
      name: '',
      role: 'Medical Doctor',
      department: 'DOCTORS',
      login: '',
      qualification: 'M.D / MBChB',
      registration: ''
    });
  };

  const filteredUsers = userList.filter(u => {
    if (deptFilter !== 'ALL' && u.department !== deptFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        u.login.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const auditLogs = [
    { id: 'LOG-881', time: '10:42 AM', user: 'Dr. Stanslaus Nsemiwe', action: 'Approved Lab Result & Signed Prescription', module: 'Doctor OPD' },
    { id: 'LOG-880', time: '10:38 AM', user: 'Judith Magere', action: 'Received Cash Payment TZS 45,000', module: 'Cashier POS' },
    { id: 'LOG-879', time: '10:30 AM', user: 'Kamongo Kamongo', action: 'Dispensed Prescription #RX-882 (Artesunate IV)', module: 'Pharmacy' },
    { id: 'LOG-878', time: '10:15 AM', user: 'Bernadeta Mshanga', action: 'Provisioned New User Account (Dr. Jackson)', module: 'Admin IT' },
    { id: 'LOG-877', time: '09:55 AM', user: 'Ngosha Jamali', action: 'Verified Dual-Signoff FBP Result #LAB-331', module: 'Laboratory' }
  ];

  return (
    <div className="space-y-4">
      {/* Page Header (Matches ToyoPay layout in Image 2) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Admin & Facility Console</h1>
          <p className="text-xs text-gray-500 font-normal">Fahari National Hospital &bull; Facility Code: 101102077629</p>
        </div>

        {/* Date Selector / Action pill */}
        <div className="flex items-center gap-2">
          <div className="bg-white px-3 py-1.5 rounded-xl text-xs text-gray-600 font-normal flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>Today, 28 Nov 2026</span>
          </div>

          <button
            onClick={() => setShowAddUserModal(true)}
            className="px-3.5 py-1.5 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Onboard staff</span>
          </button>
        </div>
      </div>

      {/* Sub-tabs Rail: Thicker rectangular tabs */}
      <div className="main-tab-rail">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'user_mgmt', label: `Staff Accounts (${userList.length})` },
          { id: 'rbac_permissions', label: 'Permissions' },
          { id: 'audit_trail', label: 'Audit Trail' },
          { id: 'system_health', label: 'System Health' }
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

      {/* Amber Alert Banner (Matches the banner in Reference Image 2: "Salio la kuanzia...") */}
      <div className="p-3.5 rounded-2xl bg-[#fff7ed] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center space-x-2.5">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <div className="text-xs text-amber-900 font-normal">
            <span className="font-medium">MOH Sync Active:</span> Daily MTUHA OPD/IPD indicators ready for electronic submission.
          </div>
        </div>
        <button
          onClick={() => triggerToast("Syncing MTUHA indicators with MOH portal...")}
          className="px-3 py-1 bg-white hover:bg-amber-50 text-amber-900 text-xs font-medium rounded-lg transition shrink-0 self-start sm:self-auto"
        >
          Verify indicators
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Top 3 KPI Cards + Quick Actions Column (Pixel-exact match to Reference Image 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            
            {/* Left 3 Columns: KPI Cards */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Card 1: Patients Today (Matches "Jumla ya mauzo" card in Image 2) */}
              <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-gray-500 font-normal">Patients today</span>
                </div>
                <div className="mt-4">
                  <div className="text-xl font-semibold text-gray-900">84</div>
                  <div className="text-[11px] text-emerald-600 font-normal mt-0.5">+12% vs yesterday</div>
                </div>
              </div>

              {/* Card 2: Revenue Collected (Matches "Faida" card in Image 2) */}
              <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-gray-500 font-normal">Collected revenue</span>
                </div>
                <div className="mt-4">
                  <div className="text-xl font-semibold text-gray-900">
                    <span className="text-xs text-gray-400 mr-1 font-semibold">TZS</span>16.8M
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">Cash + NHIF + Cards</div>
                </div>
              </div>

              {/* Card 3: Bed Occupancy (Matches "Matumizi" card in Image 2) */}
              <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-[#eef4ff] text-[#2a52be] flex items-center justify-center">
                    <Building className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-gray-500 font-normal">Inpatient beds</span>
                </div>
                <div className="mt-4">
                  <div className="text-xl font-semibold text-gray-900">42 / 68</div>
                  <div className="text-[11px] text-gray-500 font-semibold mt-0.5">62% occupancy</div>
                </div>
              </div>
            </div>

            {/* Right Column: Quick Actions (Matches "Vitendo vya haraka" in Image 2) */}
            <div className="bg-white rounded-2xl p-4 flex flex-col justify-between">
              <div className="text-xs font-semibold text-gray-900 mb-2">Quick actions</div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setShowAddUserModal(true)}
                  className="p-2.5 rounded-lg bg-[#f0f4ff] hover:bg-[#e2ecff] text-[#2a52be] flex flex-col items-center justify-center text-center transition"
                >
                  <Plus className="w-4 h-4 mb-1" />
                  <span className="text-[10px] font-normal leading-tight">Add staff</span>
                </button>
                <button
                  onClick={() => onSuperviseDepartment('cashier')}
                  className="p-2.5 rounded-lg bg-[#fef3c7]/60 hover:bg-[#fef3c7] text-amber-800 flex flex-col items-center justify-center text-center transition"
                >
                  <DollarSign className="w-4 h-4 mb-1" />
                  <span className="text-[10px] font-normal leading-tight">Receipt</span>
                </button>
                <button
                  onClick={() => onSuperviseDepartment('reports')}
                  className="p-2.5 rounded-lg bg-[#ecfdf5] hover:bg-[#d1fae5] text-emerald-800 flex flex-col items-center justify-center text-center transition"
                >
                  <FileText className="w-4 h-4 mb-1" />
                  <span className="text-[10px] font-normal leading-tight">Reports</span>
                </button>
              </div>
            </div>

          </div>

          {/* Middle Row: Trend Container + Quick Reports Link List (Matches bottom half of Image 2) */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            
            {/* Left 3 Columns: Activity Chart Container (Matches "Mwenendo" container in Image 2) */}
            <div className="lg:col-span-3 bg-white rounded-2xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-gray-900">Hospital patient trend</span>
                
                {/* Segmented In-Container Tabs (Exact match to Reference Image 5cf9cb1f) */}
                <div className="tab-container">
                  <button
                    type="button"
                    onClick={() => setPatientTrendPeriod('weekly')}
                    aria-pressed={patientTrendPeriod === 'weekly'}
                    className={patientTrendPeriod === 'weekly' ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >Weekly</button>
                  <button
                    type="button"
                    onClick={() => setPatientTrendPeriod('monthly')}
                    aria-pressed={patientTrendPeriod === 'monthly'}
                    className={patientTrendPeriod === 'monthly' ? 'tab-btn-active' : 'tab-btn-inactive'}
                  >Monthly</button>
                </div>
              </div>

              {/* Minimal Line Visualization matching Image 1 & 2 */}
              <div className="py-8 flex flex-col items-center justify-center text-center">
                <div className="w-full mb-6">
                  <div className="h-28 flex items-end justify-between gap-3 px-4 border-b border-gray-150">
                    {(patientTrendPeriod === 'weekly'
                      ? [
                          { day: 'Mon', val: 40, count: 62 },
                          { day: 'Tue', val: 65, count: 78 },
                          { day: 'Wed', val: 80, count: 84 },
                          { day: 'Thu', val: 55, count: 71 },
                          { day: 'Fri', val: 90, count: 96 },
                          { day: 'Sat', val: 45, count: 54 },
                          { day: 'Sun', val: 30, count: 38 }
                        ]
                      : [
                          { day: 'Jan', val: 48, count: 1240 },
                          { day: 'Feb', val: 55, count: 1380 },
                          { day: 'Mar', val: 62, count: 1510 },
                          { day: 'Apr', val: 50, count: 1290 },
                          { day: 'May', val: 72, count: 1720 },
                          { day: 'Jun', val: 66, count: 1600 },
                          { day: 'Jul', val: 82, count: 1940 },
                          { day: 'Aug', val: 75, count: 1810 },
                          { day: 'Sep', val: 90, count: 2160 },
                          { day: 'Oct', val: 78, count: 1880 },
                          { day: 'Nov', val: 68, count: 1650 },
                          { day: 'Dec', val: 85, count: 2030 }
                        ]
                    ).map((bar, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                        <span className="text-[10px] text-gray-400 font-normal">{bar.count}</span>
                        <div
                          style={{ height: `${bar.val}%` }}
                          className="w-full rounded-t-md bg-[#2a52be]/80 group-hover:bg-[#2a52be] transition-all"
                        />
                        <span className="text-[10px] text-gray-500 font-normal mt-1">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-400 font-normal">
                  Average daily patient volume: 69 patients &bull; Peak hours: 09:00 - 13:00
                </p>
              </div>
            </div>

            {/* Right Column: Reports Directory (Matches "Ripoti" list in Image 2) */}
            <div className="bg-white rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-gray-900 mb-1">Reports</div>
                <p className="text-[11px] text-gray-400 font-normal mb-3">Audit and operations summaries</p>

                <div className="space-y-1">
                  {[
                    { label: 'Outpatient register', id: 'reception' },
                    { label: 'Pharmacy dispensing', id: 'pharmacy' },
                    { label: 'Laboratory logbook', id: 'laboratory' },
                    { label: 'Daily cashier ledger', id: 'cashier' },
                    { label: 'NHIF claims summary', id: 'nhif' }
                  ].map((r, i) => (
                    <button
                      key={i}
                      onClick={() => onSuperviseDepartment(r.id)}
                      className="w-full flex items-center justify-between py-2 text-xs text-gray-700 hover:text-[#2a52be] transition border-b border-gray-50 last:border-0"
                    >
                      <span className="font-normal">{r.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSuperviseDepartment('reports')}
                className="mt-3 text-xs text-[#2a52be] font-medium text-left hover:underline"
              >
                View all reports &rarr;
              </button>
            </div>

          </div>

          {/* Department Cards Grid (Pure white cards, no borders) */}
          <div>
            <div className="text-xs font-semibold text-gray-900 mb-3">Live Department Desks</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {[
                { id: 'reception', name: 'Reception & Triage', staff: 'Jamaa Maridadi', queue: 14, status: 'Active' },
                { id: 'nurse', name: 'Nurse Station', staff: 'Sr. Nengepeta', queue: 9, status: 'Active' },
                { id: 'doctor', name: 'Doctor OPD', staff: 'Dr. Stanslaus', queue: 18, status: 'Active' },
                { id: 'laboratory', name: 'Health Laboratory', staff: 'Ngosha Jamali', queue: 7, status: 'Active' },
                { id: 'radiology', name: 'Radiology & Imaging', staff: 'Yekonia Mkude', queue: 4, status: 'Active' },
                { id: 'pharmacy', name: 'Pharmacy Dispensary', staff: 'Kamongo Kamongo', queue: 11, status: 'Active' },
                { id: 'cashier', name: 'Cashier & POS', staff: 'Judith Magere', queue: 6, status: 'Active' },
                { id: 'inpatient', name: 'Inpatient (IPD)', staff: 'Frank Mkude', queue: 28, status: 'Active' },
              ].map(d => (
                <div key={d.id} className="bg-white rounded-2xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-xs text-gray-900">{d.name}</span>
                      <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {d.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-1">Lead: {d.staff}</div>
                    <div className="text-xs font-normal text-gray-700 mt-2">
                      Queue: <strong className="font-medium text-[#2a52be]">{d.queue}</strong> patients
                    </div>
                  </div>

                  <button
                    onClick={() => onSuperviseDepartment(d.id)}
                    className="mt-3 w-full py-1.5 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-xs font-medium rounded-lg transition flex items-center justify-center gap-1"
                  >
                    <span>Open Desk</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STAFF ACCOUNTS */}
      {activeTab === 'user_mgmt' && (
        <div className="space-y-3">
          <div className="bg-white p-3 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Filter staff by name, role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-800 placeholder-gray-400 border-0 outline-none w-56 sm:w-64"
                />
              </div>

              <CustomDropdown
                value={deptFilter}
                onChange={setDeptFilter}
                options={[
                  { value: 'ALL', label: 'All Departments' },
                  { value: 'DOCTORS', label: 'Doctors' },
                  { value: 'NURSE', label: 'Nurse' },
                  { value: 'PHARMACY', label: 'Pharmacy' },
                  { value: 'LABORATORY', label: 'Laboratory' },
                  { value: 'CASHIER', label: 'Cashier' }
                ]}
                className="w-36 px-2.5 py-1.5 bg-[#f0f3f8] rounded-xl text-xs text-gray-700 border-0 outline-none"
              />
            </div>

            <button
              onClick={() => setShowAddUserModal(true)}
              className="px-3 py-1.5 bg-[#2a52be] text-white text-xs font-normal rounded-xl hover:bg-[#2345a3] flex items-center gap-1 self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add staff member</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-700 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Name</th>
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Login Phone</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-[#f8fafd] transition">
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-gray-900">{u.name}</div>
                      {/* <div className="text-[10px] text-gray-400 font-mono">{u.qualification}</div>    */}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#f0f3f8] text-gray-700">
                        {u.department}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-gray-700">{u.role}</td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono">{u.login}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-emerald-50 text-emerald-700">
                        Active
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => {
                          const deptKey = u.department.toLowerCase().replace('doctors', 'doctor');
                          onSuperviseDepartment(deptKey);
                        }}
                        className="px-2.5 py-1 bg-[#f0f3f8] hover:bg-[#2a52be] hover:text-white text-gray-700 text-[11px] font-normal rounded-lg transition"
                      >
                        Open desk
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PERMISSIONS */}
      {activeTab === 'rbac_permissions' && (
        <div className="bg-white rounded-2xl p-0 space-y-3 lg:min-h-[70vh]">
          <div className="px-5 pt-3">
            <h2 className="text-lg font-semibold text-gray-900">Department Role Policy</h2>
            <p className="text-[11px] text-gray-400 font-normal">Automated cadre routing on login</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-md">
              <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                <tr>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Dashboard</th>
                  <th className="py-2.5 px-3">Access Level</th>
                  <th className="py-2.5 px-3">Prescribing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { role: 'Hospital Admin', desk: 'Admin Console', access: 'All Depts', rx: 'View Only' },
                  { role: 'Medical Doctor', desk: 'Doctor OPD', access: 'Clinical Records', rx: 'Authorized' },
                  { role: 'Triage Nurse', desk: 'Nurse Station', access: 'Vitals & Care', rx: 'No Access' },
                  { role: 'Pharmacist', desk: 'Pharmacy Dispensary', access: 'Dispensary', rx: 'Dispense Only' },
                  { role: 'Lab Technologist', desk: 'Health Lab', access: 'Diagnostic Path', rx: 'No Access' },
                  { role: 'Lead Cashier', desk: 'Cashier & POS', access: 'Billing & Ledgers', rx: 'No Access' }
                ].map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{row.role}</td>
                    <td className="py-2.5 px-3 text-[#2a52be] font-normal">{row.desk}</td>
                    <td className="py-2.5 px-3 text-gray-600">{row.access}</td>
                    <td className="py-2.5 px-3 text-gray-700">{row.rx}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: AUDIT TRAIL */}
      {activeTab === 'audit_trail' && (
        <div className="bg-white rounded-2xl p-5 space-y-3 lg:min-h-[70vh]">
          <div>
            <h2 className="text-xs font-semibold text-gray-900">Security Audit Log</h2>
            <p className="text-[11px] text-gray-400 font-normal">Immutable records of patient file actions</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f0f3f8] text-gray-600 font-medium">
                <tr>
                  <th className="py-2.5 px-3">ID</th>
                  <th className="py-2.5 px-3">Time</th>
                  <th className="py-2.5 px-3">User</th>
                  <th className="py-2.5 px-3">Action</th>
                  <th className="py-2.5 px-3">Module</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {auditLogs.map(l => (
                  <tr key={l.id}>
                    <td className="py-2.5 px-3 font-mono text-gray-400">{l.id}</td>
                    <td className="py-2.5 px-3 font-mono text-gray-600">{l.time}</td>
                    <td className="py-2.5 px-3 font-medium text-gray-900">{l.user}</td>
                    <td className="py-2.5 px-3 text-gray-700">{l.action}</td>
                    <td className="py-2.5 px-3 text-gray-500">{l.module}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: SYSTEM HEALTH */}
      {activeTab === 'system_health' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 ">
          <div className="bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-900">PostgreSQL 16</span>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-normal">Healthy</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-2">Latency: 1.2ms &bull; Active connections: 14</p>
          </div>
          <div className="bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-900">Redis & Workers</span>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-normal">Running</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-2">Queue: 0 pending &bull; Celery ready</p>
          </div>
          <div className="bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-900">NHIF Gateway API</span>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-normal">Connected</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-2">Ping: 42ms &bull; SSL TLS 1.3</p>
          </div>
        </div>
      )}

      {/* Onboard User Modal (Pure white, no heavy borders, clean Inter inputs) */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 h-screen w-screen bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl min-h-[50vh] max-h-[95vh] overflow-y-auto animate-fade-up">
            <div className="p-4 bg-[#f0f3f8] flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Onboard Hospital Staff Member</h3>
              <button
                onClick={() => setShowAddUserModal(false)}
                className="text-gray-400 hover:text-gray-600 text-sm"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-4 space-y-3 text-xs">
              <div>
                <label className="block text-md font-medium text-gray-600 mb-1">Full Staff Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Frank Minja"
                  value={newUserForm.name}
                  onChange={(e) => setNewUserForm({ ...newUserForm, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-md focus:ring-1 focus:ring-[#2a52be]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Department</label>
                  <CustomDropdown
                    value={newUserForm.department}
                    onChange={(department) => setNewUserForm({ ...newUserForm, department })}
                    options={[
                      { value: 'DOCTORS', label: 'Doctor OPD' },
                      { value: 'NURSE', label: 'Nursing & Triage' },
                      { value: 'LABORATORY', label: 'Laboratory' },
                      { value: 'PHARMACY', label: 'Pharmacy' },
                      { value: 'CASHIER', label: 'Cashier & POS' },
                      { value: 'RECEPTION', label: 'Reception' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-md"
                    menuClassName="left-0"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Role</label>
                  <CustomDropdown
                    value={newUserForm.role}
                    onChange={(role) => setNewUserForm({ ...newUserForm, role })}
                    options={[
                      { value: 'Medical Doctor', label: 'Medical Doctor' },
                      { value: 'Registered Nurse', label: 'Registered Nurse' },
                      { value: 'Pharmacist', label: 'Pharmacist' },
                      { value: 'Lab Technologist', label: 'Lab Technologist' },
                      { value: 'Cashier', label: 'Cashier' }
                    ]}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-md"
                    menuClassName="left-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Login Phone *</label>
                  <input
                    type="text"
                    placeholder="0768112233"
                    value={newUserForm.login}
                    onChange={(e) => setNewUserForm({ ...newUserForm, login: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-md font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">Qualifications</label>
                  <input
                    type="text"
                    placeholder="e.g. M.D, MBChB"
                    value={newUserForm.qualification}
                    onChange={(e) => setNewUserForm({ ...newUserForm, qualification: e.target.value })}
                    className="w-full px-3 py-2 bg-[#f0f3f8] rounded-lg border-0 text-md"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-3.5 py-2.5 text-md text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-md text-white bg-[#2a52be] hover:bg-[#2345a3] rounded-lg font-medium transition"
                >
                  Save staff account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
