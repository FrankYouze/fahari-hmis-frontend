import React, { useState } from 'react';
import { Bell, Sun, Moon, ChevronDown, Check } from 'lucide-react';

export default function Header({ title = "Appointment" }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="h-16 px-6 bg-white border-b border-gray-100 flex items-center justify-between select-none z-20">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">
          {title}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3.5">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:border-gray-300 transition relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4 text-gray-600" />
            {/* Red alert badge */}
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>

          {/* Mini notifications dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl p-3 shadow-lg z-50 text-xs">
              <div className="font-semibold text-gray-900 pb-2 border-b border-gray-100 flex justify-between items-center">
                <span>Recent Alerts</span>
                <span className="text-[10px] text-brand font-medium">Clear</span>
              </div>
              <div className="py-2 space-y-2">
                <div className="p-2 bg-blue-50/50 rounded-lg">
                  <p className="font-medium text-gray-800">New OPD appointment booked</p>
                  <p className="text-[10px] text-gray-500">Dr. Ralph Edwards • 10m ago</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-800">NHIF claim batch #2025-06 ready</p>
                  <p className="text-[10px] text-gray-500">Insurance desk • 1h ago</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Light / Dark Mode Toggle Pill */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="flex items-center bg-[#f1f4f9] p-1 rounded-full border border-gray-200/60 transition"
          title="Toggle color theme"
        >
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
              !isDarkMode ? 'bg-[hsl(215,80%,48%)] text-white' : 'text-gray-400'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
          </div>
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
              isDarkMode ? 'bg-[hsl(215,80%,48%)] text-white' : 'text-gray-400'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
          </div>
        </button>

        {/* User Profile Bar */}
        <div className="relative">
          <div
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-2.5 cursor-pointer pl-2 py-1 pr-1.5 rounded-lg hover:bg-gray-50 transition"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
              alt="Razaan shah"
              className="w-8 h-8 rounded-full object-cover border border-gray-200"
            />
            <div className="text-left leading-tight hidden sm:block">
              <div className="text-xs font-semibold text-gray-900">
                Razaan shah
              </div>
              <div className="text-[10px] text-gray-400">
                razan@hello.elux
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </div>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl p-1.5 shadow-lg z-50 text-xs">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="font-semibold text-gray-900">Hospital Medical System</p>
                <p className="text-[10px] text-gray-500">Role: Reception / OPD Nurse</p>
              </div>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg text-gray-700">
                My Profile
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg text-gray-700">
                Department Switcher
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-red-50 text-red-600 rounded-lg">
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
