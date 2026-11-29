import React, { useState } from 'react';
import {
  Shield,
  Stethoscope,
  Activity,
  Pill,
  FlaskConical,
  CreditCard,
  Bed,
  ShieldCheck,
  Scissors,
  Scan,
  Users,
  Eye,
  ArrowRight,
  Lock,
  Phone,
  Sparkles,
  Building2,
  CheckCircle2
} from 'lucide-react';

export default function LoginPage({
  users = [],
  onLogin
}) {
  const [selectedUser, setSelectedUser] = useState(users[0] || null);
  const [phoneNumber, setPhoneNumber] = useState(users[0]?.login || '0768112233');
  const [password, setPassword] = useState('••••••••');

  const getRoleIcon = (dept) => {
    switch (dept?.toUpperCase()) {
      case 'ADMIN': return Shield;
      case 'DOCTORS': return Stethoscope;
      case 'NURSE': return Activity;
      case 'PHARMACY': return Pill;
      case 'LABORATORY': return FlaskConical;
      case 'CASHIER': return CreditCard;
      case 'INPATIENT': return Bed;
      case 'NHIF': return ShieldCheck;
      case 'THEATRE': return Scissors;
      case 'RADIOLOGY': return Scan;
      case 'RECEPTION': return Users;
      case 'SPECIALISTS': return Eye;
      default: return Users;
    }
  };

  const handleRoleCardClick = (user) => {
    setSelectedUser(user);
    setPhoneNumber(user.login || '07XXXXXXXX');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onLogin && selectedUser) {
      onLogin(selectedUser);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-[#f0f3f8] flex flex-col justify-between p-4 sm:p-6 md:p-8 font-sans antialiased select-none overflow-y-auto">
      
      {/* Top Branding Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between pb-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#2a52be] text-white flex items-center justify-center font-bold text-sm shadow-sm">
            F
          </div>
          <div>
            <span className="text-base font-bold text-gray-900 tracking-tight">Fahari HMIS</span>
            <span className="text-xs text-gray-400 block font-normal">Hospital Information Management System</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
            Facility Code: 101102077629 (Active)
          </span>
        </div>
      </div>

      {/* Main Container: Split into 1-Click Role Simulation on Left + Traditional Login on Right */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 my-auto py-4">
        
        {/* Left Column (8 cols): 1-Click Role Simulator Cards */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Simulate Department Workspace
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-normal mt-1">
              Select any hospital cadre below to instantly experience their customized desk and workflow.
            </p>
          </div>

          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 max-h-[58vh] overflow-y-auto pr-1">
            {users.map((u) => {
              const Icon = getRoleIcon(u.department);
              const isSelected = selectedUser?.id === u.id;
              return (
                <div
                  key={u.id}
                  onClick={() => handleRoleCardClick(u)}
                  className={`p-3.5 rounded-2xl cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white ring-2 ring-[#2a52be] shadow-sm'
                      : 'bg-white hover:bg-[#fafcff] hover:shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-[#2a52be] text-white' : 'bg-[#eef4ff] text-[#2a52be]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-[#2a52be] text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {u.department}
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <div className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                      {u.name}
                    </div>
                    <div className="text-xs text-gray-500 font-normal truncate mt-0.5">
                      {u.role}
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-normal">
                    <span>{u.login}</span>
                    <span className={`font-medium flex items-center gap-0.5 ${
                      isSelected ? 'text-[#2a52be]' : 'text-gray-500'
                    }`}>
                      <span>Launch Desk</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (4-5 cols): Selected Staff Login Box */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-center">
          <div className="bg-white rounded-3xl p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="text-center pb-2">
              <div className="w-12 h-12 rounded-2xl bg-[#eef4ff] text-[#2a52be] mx-auto flex items-center justify-center font-bold text-lg mb-2.5">
                {selectedUser ? (
                  React.createElement(getRoleIcon(selectedUser.department), { className: "w-6 h-6" })
                ) : (
                  <Lock className="w-6 h-6" />
                )}
              </div>
              <h2 className="text-base font-bold text-gray-900">
                {selectedUser?.name || "Sign In to Desk"}
              </h2>
              <p className="text-xs text-gray-500 font-normal mt-0.5">
                {selectedUser?.department} &bull; {selectedUser?.role}
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Registered Staff Mobile
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm font-mono text-gray-800"
                    placeholder="07XXXXXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Security Passcode / PIN
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm text-gray-800"
                    placeholder="Enter PIN"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#f0f3f8] text-[11px] text-gray-500 space-y-1">
                <div className="flex items-center gap-1.5 font-medium text-gray-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Automatic Cadre Routing</span>
                </div>
                <div>Logging in will land directly on the selected department workbench.</div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs sm:text-sm font-medium rounded-lg transition flex items-center justify-center gap-2 shadow-xs mt-2"
              >
                <span>Enter Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Bottom Footer Notice */}
      <div className="max-w-6xl w-full mx-auto pt-4 border-t border-gray-200/70 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
        <div>Fahari HMIS v2.0 &bull; Licensed to Ministry of Health, Community Development, Gender, Elderly & Children</div>
        <div className="flex items-center space-x-3">
          <span>Data Privacy Compliant</span>
          <span>&bull;</span>
          <span>Role-Based Access Control</span>
        </div>
      </div>

    </div>
  );
}
