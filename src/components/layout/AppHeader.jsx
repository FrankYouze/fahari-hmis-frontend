import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  Search,
  Globe,
  Grid,
  Menu,
  Plus,
  Check,
  Shield,
  Stethoscope,
  Activity,
  Pill,
  FlaskConical,
  CreditCard,
  Bed,
  Scan,
  Scissors,
  UserCheck,
  LogOut
} from 'lucide-react';

export default function AppHeader({
  activeModule = 'admin',
  activeModuleTitle = "Hospital Manager",
  currentUser,
  allUsers = [],
  onSwitchUser,
  onQuickPatientSearch,
  onAddPatientClick,
  onToggleMobileMenu,
  onLogout
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserSwitcher, setShowUserSwitcher] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (onQuickPatientSearch) onQuickPatientSearch(searchQuery);
  };

  const getDeptIcon = (dept) => {
    switch (dept) {
      case 'ADMIN': return Shield;
      case 'DOCTORS': return Stethoscope;
      case 'NURSE': return Activity;
      case 'PHARMACY': return Pill;
      case 'LABORATORY': return FlaskConical;
      case 'CASHIER': return CreditCard;
      case 'INPATIENT': return Bed;
      case 'RADIOLOGY': return Scan;
      case 'THEATRE': return Scissors;
      default: return UserCheck;
    }
  };

  const DeptIcon = getDeptIcon(currentUser?.department);

  // Determine whether "Add Patient" action is allowed in the current active module
  const canAddPatient = ['reception', 'nurse', 'doctor', 'inpatient', 'admin', 'cashier'].includes(activeModule);

  return (
    <header className="h-14 px-3 sm:px-4 md:px-5 bg-[#2a52be] text-white flex items-center justify-between select-none z-30 flex-shrink-0 w-full shadow-sm">
      
      {/* Left of Main Top Bar: Mobile Toggle + Add Patient Button (if module allows) */}
      <div className="flex items-center space-x-2.5 min-w-0">
        {/* Mobile menu hamburger */}
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Clear "+ Add Patient" Button on Main Side (Active if module allows) */}
        {canAddPatient ? (
          <button
            onClick={onAddPatientClick}
            className="bg-[#10b981] hover:bg-[#059669] text-white text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Patient</span>
          </button>
        ) : (
          <span className="text-md sm:text-lg font-semibold tracking-tight text-white/90 truncate">
            {activeModuleTitle}
          </span>
        )}
      </div>

      {/* Center: Search pill input */}
      <div className="flex-1 max-w-xs sm:max-w-md mx-2 sm:mx-4">
        <form onSubmit={handleSearch} className="relative">
          <Search className="w-3.5 h-3.5 text-white/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search patient, MRN, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm font-normal bg-white/15 text-white placeholder-white/60 rounded-lg border-0 focus:bg-white/25 focus:ring-1 focus:ring-white/40 outline-none transition"
          />
        </form>
      </div>

      {/* Right Controls: Notifications, Language, Apps, Current User Profile */}
      <div className="flex items-center space-x-1 sm:space-x-2">
        {/* Active Module Badge (Visible on larger screens) */}
        {canAddPatient && (
          <span className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 text-white mr-1 truncate">
            {activeModuleTitle}
          </span>
        )}

        {/* Language switch icon */}
        <button
          className="w-8 h-8 rounded-lg text-white/80 hover:text-white hover:bg-white/10 hidden sm:flex items-center justify-center transition text-xs"
          title="Language: English / Swahili"
        >
          <Globe className="w-4 h-4" />
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserSwitcher(false);
            }}
            className="w-8 h-8 rounded-lg text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center transition relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-400 ring-2 ring-[#2a52be]"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-white text-gray-800 rounded-2xl shadow-xl z-50 p-3 border-0 animate-fade-up">
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="text-xs font-semibold text-gray-800">Notifications</span>
                <span className="text-[11px] text-[#2a52be] font-medium cursor-pointer">Mark all read</span>
              </div>
              <div className="py-2 space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#f0f3f8]">
                  <p className="font-semibold text-gray-900">New OPD patient registered</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Claudia Kamili (MRN: 10 05 21)</p>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50">
                  <p className="font-semibold text-amber-900">Lab test complete</p>
                  <p className="text-[11px] text-amber-700 mt-0.5">FBP ready for clinician review</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Grid menu icon */}
        <button
          className="w-8 h-8 rounded-lg text-white/80 hover:text-white hover:bg-white/10 hidden sm:flex items-center justify-center transition"
          title="Apps"
        >
          <Grid className="w-4 h-4" />
        </button>

        {/* User Pill with Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserSwitcher(!showUserSwitcher);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-1.5 pl-1.5 pr-2 py-1 rounded-lg hover:bg-white/10 transition"
          >
            <div className="w-6 h-6 rounded-md bg-white text-[#2a52be] flex items-center justify-center font-bold text-xs shadow-xs">
              {currentUser?.name ? currentUser.name[0] : 'F'}
            </div>
            <span className="text-xs sm:text-sm font-medium text-white hidden md:inline truncate max-w-[120px]">
              {currentUser?.name || "Staff"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-white/70" />
          </button>

          {/* User Switcher Dropdown */}
          {showUserSwitcher && (
            <div className="absolute right-0 mt-2 w-80 bg-white text-gray-800 rounded-2xl shadow-xl z-50 overflow-hidden border-0 animate-fade-up">
              <div className="p-3.5 bg-[#f0f3f8]">
                <div className="text-xs font-semibold text-gray-800 uppercase tracking-wide">
                  Switch Active Role
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Simulate any hospital department workspace
                </p>
              </div>

              <div className="p-2 max-h-72 overflow-y-auto space-y-1">
                {allUsers.map((u) => {
                  const isCurrent = currentUser?.id === u.id;
                  const Icon = getDeptIcon(u.department);
                  return (
                    <button
                      key={u.id}
                      onClick={() => {
                        if (onSwitchUser) onSwitchUser(u);
                        setShowUserSwitcher(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition ${
                        isCurrent
                          ? 'bg-[#eef4ff] text-[#2a52be] font-semibold'
                          : 'hover:bg-[#f0f3f8] text-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          isCurrent ? 'bg-[#2a52be] text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <div className="text-xs font-semibold text-gray-900 truncate">{u.name}</div>
                          <div className="text-[11px] text-gray-500 truncate">{u.department} &bull; {u.role}</div>
                        </div>
                      </div>
                      {isCurrent && <Check className="w-3.5 h-3.5 text-[#2a52be] shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Logout button at bottom of dropdown */}
              <div className="p-2.5 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                <span className="text-[11px] text-gray-400">Current: {currentUser?.department}</span>
                <button
                  onClick={() => {
                    setShowUserSwitcher(false);
                    if (onLogout) onLogout();
                  }}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log out to Login Page</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
