import React, { useState } from 'react';
import {
  ShieldCheck,
  FlaskConical,
  CreditCard,
  ArrowRight,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ChevronDown,
  UserCheck
} from 'lucide-react';

function CustomDropdown({ value, options, onChange, className = '', menuClassName = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((option) => String(option.value) === String(value));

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
        <ChevronDown className={`w-4 h-4 shrink-0 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute z-[60] mt-1 w-full max-h-60 overflow-y-auto rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-black/5 ${menuClassName}`}
        >
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={String(option.value) === String(value)}
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left text-xs rounded-lg transition ${
                String(option.value) === String(value)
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

const HOSPITAL_STOCK_IMAGE =
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1400&q=80';

export default function LoginPage({
  users = [],
  onLogin
}) {
  const [selectedUserId, setSelectedUserId] = useState(users[0]?.id || '');
  const [phoneNumber, setPhoneNumber] = useState(users[0]?.login || '0715729597');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const selectedUser =
    users.find((u) => String(u.id) === String(selectedUserId)) ||
    users.find((u) => u.login === phoneNumber) ||
    users[0] ||
    null;

  const handleStaffChange = (userId) => {
    setSelectedUserId(userId);
    const matched = users.find((u) => String(u.id) === String(userId));
    if (matched) {
      setPhoneNumber(matched.login || '');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const targetUser =
      users.find((u) => u.login === phoneNumber.trim()) || selectedUser;
    if (onLogin && targetUser) {
      onLogin(targetUser);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-white grid grid-cols-1 lg:grid-cols-2 font-sans antialiased">
      {/* Left Half: Stock Image with Blue Color Accent Overlay + 3 Feature Pills */}
      <div className="relative hidden lg:flex flex-col justify-between p-10 xl:p-14 overflow-hidden bg-[#2a52be]">
        <img
          src={HOSPITAL_STOCK_IMAGE}
          alt="Fahari National Hospital"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a52be]/90 via-[#2a52be]/80 to-[#162d6e]/95" />

        {/* Top Brand Mark */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#2a52be] flex items-center justify-center font-bold text-base shadow-sm">
              F
            </div>
            <div>
              <span className="text-base font-bold text-white tracking-tight block">Fahari HMIS</span>
              <span className="text-xs text-blue-100 font-normal">Fahari National Hospital</span>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25">
            Facility 101102077629
          </span>
        </div>

        {/* Bottom Copy + 3 Main Feature Pills */}
        <div className="relative z-10 space-y-6 max-w-lg">
          <div className="space-y-2.5">
            <h2 className="text-3xl font-bold text-white tracking-tight leading-tight">
              Unified Clinical &amp; Hospital Operations
            </h2>
            <p className="text-sm text-blue-100/90 font-normal leading-relaxed">
              Streamline patient intake, diagnostics, pharmacy dispensing, and insurance claims from one workspace.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-200" />
              <span>Electronic Patient Records</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25">
              <FlaskConical className="w-3.5 h-3.5 text-blue-200" />
              <span>Lab, Imaging &amp; Pharmacy</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25">
              <CreditCard className="w-3.5 h-3.5 text-blue-200" />
              <span>NHIF &amp; Instant Billing</span>
            </span>
          </div>
        </div>
      </div>

      {/* Right Half: Clean SaaS Login Form */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-white">
        {/* Mobile Brand Header */}
        <div className="flex items-center justify-between lg:justify-end">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-[#2a52be] text-white flex items-center justify-center font-bold text-sm">
              F
            </div>
            <div>
              <span className="text-sm font-bold text-gray-900 block">Fahari HMIS</span>
              <span className="text-[11px] text-gray-500">Hospital Management</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>System Online</span>
          </span>
        </div>

        {/* Centered Login Form */}
        <div className="w-full max-w-md mx-auto my-auto py-8 space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Sign in to your desk
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-normal">
              Select your staff profile or enter your registered credentials to continue.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Staff Profile
              </label>
              <div className="relative">
                <CustomDropdown
                  value={selectedUserId}
                  onChange={handleStaffChange}
                  options={users.map((u) => ({
                    value: u.id,
                    label: `${u.name} (${u.department})`
                  }))}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl text-xs sm:text-sm text-gray-800 border-0 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Registered Staff Mobile
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs sm:text-sm font-mono text-gray-900"
                  placeholder="07XXXXXXXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">
                Security Passcode / PIN
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs sm:text-sm text-gray-900"
                  placeholder="Enter PIN"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  aria-label={showPassword ? 'Hide PIN' : 'Show PIN'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {selectedUser && (
              <div className="p-3.5 rounded-xl bg-[#f8fafd] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-gray-700">
                  <UserCheck className="w-4 h-4 text-[#2a52be]" />
                  <span>Routed to {selectedUser.department}</span>
                </div>
                <span className="text-[11px] text-gray-500">{selectedUser.role}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs sm:text-sm font-semibold rounded-xl transition flex items-center justify-center gap-2"
            >
              <span>Sign in to Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Clean Minimal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-2 pt-4 border-t border-gray-100">
          <span>Fahari HMIS v2.0</span>
          <span>Role-Based Access Control</span>
        </div>
      </div>
    </div>
  );
}
