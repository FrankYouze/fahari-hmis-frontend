import React from 'react';
import {
  Users,
  Activity,
  Stethoscope,
  FlaskConical,
  Scan,
  Scissors,
  Pill,
  CreditCard,
  Bed,
  ShieldCheck,
  Eye,
  Package,
  BarChart3,
  Settings,
  LogOut,
  X,
  Shield,
  PanelLeftClose
} from 'lucide-react';

export default function AppSidebar({
  activeModule = 'admin',
  onSelectModule,
  currentUser,
  patientQueueCount = {},
  isOpenMobile = false,
  onCloseMobile,
  onLogout,
  collapsed = false,
  onToggleCollapse
}) {
  const dept = currentUser?.department?.toUpperCase() || 'ADMIN';
  const isAdmin = dept === 'ADMIN';

  // Role-Based Access Control (RBAC): Hide navigation items if not accessible to the current user
  const isModuleAccessible = (moduleId) => {
    if (isAdmin) return true; // Hospital Administrator & IT Console has full supervisory access to all modules

    switch (dept) {
      case 'DOCTORS':
        return ['doctor', 'inpatient', 'theatre', 'specialists', 'laboratory', 'radiology'].includes(moduleId);

      case 'NURSE':
        return ['nurse', 'inpatient', 'reception'].includes(moduleId);

      case 'PHARMACY':
        return ['pharmacy', 'inventory'].includes(moduleId);

      case 'LABORATORY':
        return ['laboratory', 'inventory'].includes(moduleId);

      case 'RADIOLOGY':
        return ['radiology'].includes(moduleId);

      case 'CASHIER':
        return ['cashier', 'reports'].includes(moduleId);

      case 'RECEPTION':
        return ['reception', 'nurse'].includes(moduleId);

      case 'INPATIENT':
        return ['inpatient', 'nurse', 'doctor'].includes(moduleId);

      case 'NHIF':
        return ['nhif', 'reports'].includes(moduleId);

      case 'THEATRE':
        return ['theatre', 'doctor', 'inpatient'].includes(moduleId);

      case 'SPECIALISTS':
      case 'DENTAL':
      case 'EYE':
        return ['specialists', 'doctor'].includes(moduleId);

      default:
        return ['reception', 'nurse', 'doctor'].includes(moduleId);
    }
  };

  // Section 1: Core Patient Flow
  const coreNavItems = [
    { id: 'admin', label: 'Overview', icon: Activity, show: isAdmin },
    { id: 'reception', label: 'Reception', icon: Users, badge: patientQueueCount['reception'] || 14 },
    { id: 'nurse', label: 'Nurse Triage', icon: Activity, badge: patientQueueCount['nurse'] || 9 },
    { id: 'doctor', label: 'Doctor OPD', icon: Stethoscope, badge: patientQueueCount['doctor'] || 18 },
    { id: 'inpatient', label: 'Inpatient (IPD)', icon: Bed, badge: patientQueueCount['inpatient'] || 28 },
  ];

  // Section 2: Clinical & Diagnostics
  const clinicalNavItems = [
    { id: 'laboratory', label: 'Health Lab', icon: FlaskConical, badge: patientQueueCount['laboratory'] || 7 },
    { id: 'radiology', label: 'Radiology', icon: Scan, badge: patientQueueCount['radiology'] || 4 },
    { id: 'theatre', label: 'Theatre Suite', icon: Scissors, badge: patientQueueCount['theatre'] || 2 },
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill, badge: patientQueueCount['pharmacy'] || 11 },
    { id: 'specialists', label: 'Specialists', icon: Eye, badge: 5 },
  ];

  // Section 3: Operations & Finance
  const financeNavItems = [
    { id: 'cashier', label: 'Cashier & POS', icon: CreditCard, badge: patientQueueCount['cashier'] || 6 },
    { id: 'nhif', label: 'Insurance & Claims', icon: ShieldCheck, badge: patientQueueCount['nhif'] || 21 },
    { id: 'inventory', label: 'Store Stock', icon: Package },
    { id: 'reports', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings, show: isAdmin },
  ];

  // Filter items according to the user's role access permissions
  const visibleCoreItems = coreNavItems.filter(item => item.show !== false && isModuleAccessible(item.id));
  const visibleClinicalItems = clinicalNavItems.filter(item => item.show !== false && isModuleAccessible(item.id));
  const visibleFinanceItems = financeNavItems.filter(item => item.show !== false && isModuleAccessible(item.id));

  const handleItemClick = (modId) => {
    onSelectModule(modId);
    if (onCloseMobile) onCloseMobile();
  };

  const renderNavGroup = (items) => (
    <div className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeModule === item.id;

        if (collapsed) {
          // Collapsed thin strip mode: only icons centered with tooltip
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              title={`${item.label} ${item.badge ? `(${item.badge})` : ''}`}
    className={`w-10 h-10 mx-auto rounded-lg flex items-center justify-center transition-all relative group
  border-0! outline-none! ring-0!
  focus:outline-none! focus:ring-0!
  focus-visible:outline-none! focus-visible:ring-0!
  [-webkit-tap-highlight-color:transparent]
  ${isActive
    ? 'bg-[#2a52be] text-white shadow-xs'
    : 'text-[#64748b] hover:bg-[#f1f4f9] hover:text-[#1a2235]'}`}
            >
              <Icon className="w-5 h-5" />
              {item.badge && !isActive && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#2a52be] stroke-[1.5]"></span>
              )}
              {/* Tooltip on hover */}
              <div className="absolute left-14 ml-1 px-2.5 py-1 bg-gray-900 text-white text-xs font-medium rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition z-50 shadow-md">
                {item.label} {item.badge ? `(${item.badge})` : ''}
              </div>
            </button>
          );
        }

        // Expanded mode: Exact match to Reference Image media_1795832704084_5cf9cb1f.png
        // Active item: soft blue row bg, icon inside dark blue square container, blue bold text
        return (
          <button
            key={item.id}
            onClick={() => handleItemClick(item.id)}
         className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-md font-light transition-all group border-0 outline-none ring-0 shadow-none focus:outline-none focus:ring-0 focus:shadow-none focus-visible:outline-none focus-visible:ring-0 ${
  isActive 
                ? 'bg-[#edf2fe] text-[#2a52be] font-semibold'
                : 'text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a]'
            }`}
          >
            <div className="flex items-center space-x-3 truncate">
              {isActive ? (
                <div className="w-8 h-8 rounded-lg bg-[#2a52be] text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Icon className="w-4 h-4 stroke-[1.8]" />
                </div>
              ) : (
                <div className="w-7 h-7 flex items-center justify-center shrink-0 text-[#64748b] group-hover:text-[#1e293b]">
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                </div>
              )}
              <span className={`truncate text-sm ${isActive ? 'font-semibold text-[#2a52be]' : 'font-medium'}`}>
                {item.label}
              </span>
            </div>

            {item.badge && (
              <span className={`text-xs px-2 py-0.5 rounded-md font-semibold ${
                isActive ? 'bg-[#2a52be] text-white' : 'bg-gray-100 text-gray-700'
              }`}>
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Pure White Collapsible Sidebar - slightly wider (w-64) when open, no scrollbar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 md:static md:z-20 h-full flex flex-col justify-between bg-white text-gray-700 select-none border-r border-[#eaedf3] transition-all duration-200 flex-shrink-0 no-scrollbar ${
          isOpenMobile ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'
        } ${collapsed ? 'md:w-16' : 'md:w-64'}`}
      >
        {/* Top Header of Sidebar: Logo + Collapse/Expand Toggle */}
        <div className={`h-14 flex items-center border-b border-gray-100 shrink-0 ${
          collapsed ? 'justify-center px-1' : 'justify-between px-4'
        }`}>
          {collapsed ? (
            <button
              onClick={onToggleCollapse}
              className="w-10 h-10 rounded-xl bg-[#2a52be] text-white flex items-center justify-center font-bold text-sm shadow-xs hover:bg-[#2345a3] transition"
              title="Expand Navigation (Click to expand)"
            >
              F
            </button>
          ) : (
            <>
              <div className="flex items-center space-x-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#2a52be] text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                  F
                </div>
                <div className="truncate">
                  <div className="text-sm font-bold text-gray-900 tracking-tight leading-none">Fahari HMIS</div>
                  <div className="text-[11px] text-gray-400 font-normal leading-tight mt-1">{dept} Workspace</div>
                </div>
              </div>

              {/* Collapse Button to toggle to thin strip */}
              <button
                onClick={onToggleCollapse}
                className="hidden md:flex p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
                title="Collapse sidebar to thin strip"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>

              {/* Mobile Close Button */}
              <button
                onClick={onCloseMobile}
                className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Scrollable Navigation Groups - NO scrollbar visible */}
        <div className="flex-1 overflow-y-auto py-3 px-3 space-y-2 no-scrollbar">
          
          {/* Group 1: Core Flow */}
          {visibleCoreItems.length > 0 && renderNavGroup(visibleCoreItems)}

          {/* Section Divider 1 */}
          {visibleCoreItems.length > 0 && visibleClinicalItems.length > 0 && (
            <div className="h-[1px] bg-gray-100 my-3 mx-1" />
          )}

          {/* Group 2: Clinical Services */}
          {visibleClinicalItems.length > 0 && (
            <>
              {!collapsed && (
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-1 mt-1">
                  Clinical
                </div>
              )}
              {renderNavGroup(visibleClinicalItems)}
            </>
          )}

          {/* Section Divider 2 */}
          {(visibleCoreItems.length > 0 || visibleClinicalItems.length > 0) && visibleFinanceItems.length > 0 && (
            <div className="h-[1px] bg-gray-100 my-3 mx-1" />
          )}

          {/* Group 3: Operations & Finance */}
          {visibleFinanceItems.length > 0 && (
            <>
              {!collapsed && (
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-1 mt-1">
                  Manage
                </div>
              )}
              {renderNavGroup(visibleFinanceItems)}
            </>
          )}

        </div>

        {/* Bottom User Profile Section - Clean Minimal Footer */}
        <div className={`p-3 border-t border-gray-100 flex items-center shrink-0 ${
          collapsed ? 'justify-center' : 'justify-between px-3.5'
        }`}>
          {collapsed ? (
            <button
              onClick={onLogout}
              className="w-10 h-10 rounded-lg bg-[#f0f3f8] hover:bg-rose-50 text-[#2a52be] hover:text-rose-600 font-bold text-xs flex items-center justify-center transition"
              title={`Logged in as ${currentUser?.name} (${dept}). Click to log out.`}
            >
              {currentUser?.name ? currentUser.name[0] : 'U'}
            </button>
          ) : (
            <>
              <div className="flex items-center space-x-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#f0f3f8] text-[#2a52be] font-bold text-xs flex items-center justify-center shrink-0">
                  {currentUser?.name ? currentUser.name[0] : 'U'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-gray-900 truncate">
                    {currentUser?.name || "Staff User"}
                  </div>
                  <div className="text-[11px] text-gray-400 truncate">
                    {dept} &bull; {currentUser?.role || "Staff"}
                  </div>
                </div>
              </div>

              <button
                onClick={onLogout}
                title="Switch User / Log Out"
                className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

      </aside>
    </>
  );
}
