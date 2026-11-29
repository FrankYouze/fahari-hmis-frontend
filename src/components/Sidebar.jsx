import React, { useState } from 'react';
import {
  LayoutGrid,
  User,
  CalendarCheck2,
  Calendar,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Activity
} from 'lucide-react';

export default function Sidebar({ activeTab = 'appointment', onTabChange }) {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: LayoutGrid, label: 'Dashboard' },
    { id: 'doctors', icon: User, label: 'Doctors' },
    { id: 'appointment', icon: CalendarCheck2, label: 'Appointment' },
    { id: 'schedule', icon: Calendar, label: 'Schedule' },
  ];

  const bottomItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'help', icon: HelpCircle, label: 'Help' },
    { id: 'logout', icon: LogOut, label: 'Logout' },
  ];

  return (
    <aside
      className={`relative flex flex-col justify-between items-center py-4 px-2.5 bg-[#141722] text-gray-400 select-none transition-all duration-200 z-30 ${
        collapsed ? 'w-16' : 'w-16'
      }`}
    >
      {/* Top Section: Brand + Menu */}
      <div className="flex flex-col items-center w-full">
        {/* Brand Logo */}
        <div className="relative mb-5 group cursor-pointer" title="Fahari HMIS">
          <div className="w-10 h-10 rounded-xl bg-[hsl(215,80%,48%)] text-white flex items-center justify-center shadow-none transition-transform hover:scale-105">
            {/* Fahari Cross / Sparkle Star */}
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="2" x2="12" y2="22"></line>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
              <line x1="19.07" y1="4.93" x2="4.93" y2="19.07"></line>
            </svg>
          </div>

          {/* Collapse/Expand mini button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="absolute -right-3 top-2.5 w-4 h-4 bg-white rounded-full border border-gray-300 text-gray-600 flex items-center justify-center text-[10px] hover:text-black hover:border-gray-400 transition"
          >
            <ChevronLeft className="w-2.5 h-2.5" />
          </button>
        </div>

        {/* Menu label */}
        <span className="text-[10px] font-medium text-gray-500 mb-3 tracking-wide">
          Menu
        </span>

        {/* Navigation Items */}
        <nav className="flex flex-col items-center space-y-2.5 w-full">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange && onTabChange(item.id)}
                title={item.label}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isActive
                    ? 'bg-[#212638] text-white border border-[#2d344d]'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#1a1e2c]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center space-y-2.5 w-full pt-4 border-t border-[#1e2333]">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              title={item.label}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-200 hover:bg-[#1a1e2c] transition-all"
            >
              <Icon className="w-4 h-4" />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
