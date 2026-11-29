import React, { useState } from 'react';
import AppSidebar from './components/layout/AppSidebar';
import AppHeader from './components/layout/AppHeader';
import PatientFileDrawer from './components/layout/PatientFileDrawer';
import AssignForwardModal from './components/layout/AssignForwardModal';
import LoginPage from './components/auth/LoginPage';

// Department Modules
import AdminDashboard from './components/modules/AdminDashboard';
import ReceptionModule from './components/modules/ReceptionModule';
import NurseModule from './components/modules/NurseModule';
import DoctorModule from './components/modules/DoctorModule';
import LaboratoryModule from './components/modules/LaboratoryModule';
import RadiologyModule from './components/modules/RadiologyModule';
import TheatreModule from './components/modules/TheatreModule';
import PharmacyModule from './components/modules/PharmacyModule';
import CashierModule from './components/modules/CashierModule';
import InpatientModule from './components/modules/InpatientModule';
import NHIFClaimsModule from './components/modules/NHIFClaimsModule';
import SpecialistsModule from './components/modules/SpecialistsModule';
import InventoryPurchasingModule from './components/modules/InventoryPurchasingModule';
import ReportsModule from './components/modules/ReportsModule';
import SettingsModule from './components/modules/SettingsModule';

// Mock Data
import {
  MOCK_PATIENTS,
  MOCK_USERS,
  MOCK_DEPARTMENTS,
  MOCK_VITALS,
  MOCK_MEDICAL_HISTORIES,
  MOCK_DIAGNOSES,
  MOCK_SERVICES,
  MOCK_PRESCRIPTIONS,
  MOCK_NOTICES,
  MOCK_JOB_FLOW
} from './data/hmisMockData';

import {
  CheckCircle2,
  X,
  Plus
} from 'lucide-react';

export default function App() {
  const [usersList, setUsersList] = useState([
    ...MOCK_USERS,
    { id: 13, name: "Amina Omari", role: "NHIF Claims Officer", department: "NHIF", login: "0788223344", qualification: "Health Insurance Specialist", signature: "A. Omari" },
    { id: 14, name: "Dr. Floyd Miles", role: "General Surgeon", department: "THEATRE", login: "0711998877", qualification: "M.D / MMED (Surgery)", signature: "Dr. F. Miles" },
    { id: 15, name: "Dr. Jackson Robert", role: "Specialist Physician", department: "SPECIALISTS", login: "0755114477", qualification: "M.D / Specialist", signature: "Dr. J. Robert" }
  ]);

  // Login authentication simulation state (defaults to true for active testing, can log out anytime)
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Current logged in staff member
  const [currentUser, setCurrentUser] = useState(usersList[0]);
  const [activeModule, setActiveModule] = useState('admin');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sidebar collapsed state (collapsible to a thin strip with only icons)
  const [collapsedNav, setCollapsedNav] = useState(false);

  // Patient File Modal state
  const [isFileDrawerOpen, setIsFileDrawerOpen] = useState(false);
  const [drawerPatient, setDrawerPatient] = useState(MOCK_PATIENTS[0]);

  // Assign / Forward Modal state
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [forwardPatient, setForwardPatient] = useState(MOCK_PATIENTS[0]);

  // Toast notification
  const [toastMessage, setToastMessage] = useState(null);

  // Add Patient modal state (triggered by "+ Add Patient" button on top bar)
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [newPatientForm, setNewPatientForm] = useState({
    name: '',
    phone: '',
    gender: 'Female',
    payer: 'UNINSURED',
    department: 'DOCTORS'
  });

  // Patient queue counters across departments
  const [queueCounts, setQueueCounts] = useState({
    reception: 14,
    nurse: 9,
    doctor: 18,
    laboratory: 7,
    radiology: 4,
    theatre: 2,
    pharmacy: 11,
    cashier: 6,
    inpatient: 28,
    nhif: 21,
    specialists: 5,
    requisition: 3
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Helper to map department to initial landing dashboard
  const getDefaultModuleForDept = (dept) => {
    switch (dept?.toUpperCase()) {
      case 'ADMIN': return 'admin';
      case 'DOCTORS': return 'doctor';
      case 'NURSE': return 'nurse';
      case 'PHARMACY': return 'pharmacy';
      case 'LABORATORY': return 'laboratory';
      case 'RADIOLOGY': return 'radiology';
      case 'CASHIER': return 'cashier';
      case 'RECEPTION': return 'reception';
      case 'INPATIENT': return 'inpatient';
      case 'NHIF': return 'nhif';
      case 'THEATRE': return 'theatre';
      case 'SPECIALISTS':
      case 'DENTAL':
      case 'EYE': return 'specialists';
      default: return 'admin';
    }
  };

  // Handle Login from LoginPage
  const handleUserLogin = (selectedUser) => {
    setCurrentUser(selectedUser);
    const targetMod = getDefaultModuleForDept(selectedUser.department);
    setActiveModule(targetMod);
    setIsLoggedIn(true);
    showToast(`Welcome, ${selectedUser.name}! Routed to ${selectedUser.department} desk.`);
  };

  // Switch active staff user
  const handleSwitchUser = (selectedUser) => {
    setCurrentUser(selectedUser);
    const targetMod = getDefaultModuleForDept(selectedUser.department);
    setActiveModule(targetMod);
    showToast(`Switched profile: ${selectedUser.name} (${selectedUser.department})`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    showToast('Logged out to login screen. Select another role to simulate.');
  };

  // IT Admin onboards new user into the hospital
  const handleAddNewUser = (newUser) => {
    setUsersList(prev => [newUser, ...prev]);
    showToast(`Staff member ${newUser.name} created.`);
  };

  const handleOpenPatientFile = (patient) => {
    const fullPatient = MOCK_PATIENTS.find(p => p.id === patient?.id || p.id === patient?.patientId) || patient;
    setDrawerPatient(fullPatient);
    setIsFileDrawerOpen(true);
  };

  const handleAssignForward = (patient) => {
    const fullPatient = MOCK_PATIENTS.find(p => p.id === patient?.id || p.id === patient?.patientId) || patient;
    setForwardPatient(fullPatient);
    setIsAssignModalOpen(true);
  };

  const handleForwardSuccess = (routingData) => {
    showToast(`Patient ${forwardPatient.name} routed to ${routingData.targetDept}`);
  };

  const handleQuickPatientSearch = (query) => {
    if (!query) return;
    const found = MOCK_PATIENTS.find(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.fileNumber.toLowerCase().includes(query.toLowerCase()) ||
      (p.phone && p.phone.includes(query))
    );
    if (found) {
      handleOpenPatientFile(found);
      showToast(`Found: ${found.name} (${found.fileNumber})`);
    } else {
      showToast(`No match found for "${query}"`);
    }
  };

  const handleAddPatientSubmit = (e) => {
    e.preventDefault();
    if (!newPatientForm.name) return;
    showToast(`Patient "${newPatientForm.name}" registered with MRN ${Math.floor(Math.random() * 89 + 10)} 05 21`);
    setShowAddPatientModal(false);
    setNewPatientForm({ name: '', phone: '', gender: 'Female', payer: 'UNINSURED', department: 'DOCTORS' });
  };

  // Module Title mapper
  const getModuleTitle = () => {
    switch (activeModule) {
      case 'admin': return 'Hospital Administration';
      case 'reception': return 'Reception & Intake';
      case 'nurse': return 'Nurse Station & Triage';
      case 'doctor': return 'Doctor OPD Workbench';
      case 'laboratory': return 'Laboratory Diagnostics';
      case 'radiology': return 'Radiology & Imaging';
      case 'theatre': return 'Operating Theatre';
      case 'pharmacy': return 'Pharmacy Dispensary';
      case 'cashier': return 'Cashier & POS';
      case 'inpatient': return 'Inpatient (IPD) Wards';
      case 'nhif': return 'NHIF Claims Portal';
      case 'specialists': return 'Specialized Clinics';
      case 'inventory': return 'Inventory & Stores';
      case 'reports': return 'Reports & Analytics';
      case 'settings': return 'System Settings';
      default: return 'Hospital Information Management';
    }
  };

  // If user is logged out, render the Login Page
  if (!isLoggedIn) {
    return (
      <LoginPage
        users={usersList}
        onLogin={handleUserLogin}
      />
    );
  }

  return (
    <div className="h-screen w-screen flex bg-[#f0f3f8] text-gray-900 overflow-hidden font-sans antialiased">
      
      {/* 1. Left Nav: Pure White Collapsible Sidebar running top to bottom */}
      <AppSidebar
        activeModule={activeModule}
        onSelectModule={(mod) => setActiveModule(mod)}
        currentUser={currentUser}
        patientQueueCount={queueCounts}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onLogout={handleLogout}
        collapsed={collapsedNav}
        onToggleCollapse={() => setCollapsedNav(!collapsedNav)}
      />

      {/* 2. Main Area: Top Bar on Main Side + Scrollable Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Main Top Bar (Deep Blue Header on the Main Side with Add Patient on the left) */}
        <AppHeader
          activeModule={activeModule}
          activeModuleTitle={getModuleTitle()}
          currentUser={currentUser}
          allUsers={usersList}
          onSwitchUser={handleSwitchUser}
          onQuickPatientSearch={handleQuickPatientSearch}
          onAddPatientClick={() => setShowAddPatientModal(true)}
          onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          onLogout={handleLogout}
        />

        {/* Scrollable Main Workspace Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
          {activeModule === 'admin' && (
            <AdminDashboard
              users={usersList}
              departments={MOCK_DEPARTMENTS}
              onAddNewUser={handleAddNewUser}
              onSuperviseDepartment={(deptId) => setActiveModule(deptId)}
              onOpenPatientFile={handleOpenPatientFile}
              showToast={showToast}
            />
          )}

          {activeModule === 'reception' && (
            <ReceptionModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'nurse' && (
            <NurseModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'doctor' && (
            <DoctorModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'laboratory' && (
            <LaboratoryModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'radiology' && (
            <RadiologyModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'theatre' && (
            <TheatreModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'pharmacy' && (
            <PharmacyModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'cashier' && (
            <CashierModule
              onOpenPatientFile={handleOpenPatientFile}
              showToast={showToast}
            />
          )}

          {activeModule === 'inpatient' && (
            <InpatientModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {activeModule === 'nhif' && (
            <NHIFClaimsModule
              onOpenPatientFile={handleOpenPatientFile}
              showToast={showToast}
            />
          )}

          {activeModule === 'specialists' && (
            <SpecialistsModule
              onOpenPatientFile={handleOpenPatientFile}
              onAssignForward={handleAssignForward}
              showToast={showToast}
            />
          )}

          {(activeModule === 'inventory' || activeModule === 'requisition') && (
            <InventoryPurchasingModule showToast={showToast} />
          )}

          {activeModule === 'reports' && (
            <ReportsModule showToast={showToast} />
          )}

          {activeModule === 'settings' && (
            <SettingsModule showToast={showToast} />
          )}
        </main>
      </div>

      {/* Add Patient Modal (Triggered by "+ Add Patient" green button on Main Top Bar) */}
      {showAddPatientModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden animate-fade-up shadow-xl">
            <div className="p-4 sm:p-5 bg-[#f0f3f8] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Add New Patient</h3>
                <p className="text-xs text-gray-500 font-normal">Create patient file and assign visit</p>
              </div>
              <button
                onClick={() => setShowAddPatientModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 bg-white rounded-lg transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddPatientSubmit} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Full Patient Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Claudia Kamili Kombe"
                  value={newPatientForm.name}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm text-gray-900 font-normal"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    placeholder="0755297783"
                    value={newPatientForm.phone}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm font-mono text-gray-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Gender</label>
                  <select
                    value={newPatientForm.gender}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, gender: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm text-gray-800"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Payer Scheme</label>
                  <select
                    value={newPatientForm.payer}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, payer: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm text-gray-800"
                  >
                    <option value="UNINSURED">Cash / Uninsured</option>
                    <option value="NHIF">NHIF Insured</option>
                    <option value="STRATERGY">Strategis Insurance</option>
                    <option value="JUBILEE">Jubilee</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Route to Desk</label>
                  <select
                    value={newPatientForm.department}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-lg border-0 text-xs sm:text-sm text-gray-800"
                  >
                    <option value="NURSE">Triage Nurse</option>
                    <option value="DOCTORS">Doctor OPD</option>
                    <option value="LABORATORY">Laboratory</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddPatientModal(false)}
                  className="px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2a52be] hover:bg-[#2345a3] rounded-lg transition shadow-xs"
                >
                  Register & Assign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Slide-in Patient File Drawer */}
      <PatientFileDrawer
        isOpen={isFileDrawerOpen}
        onClose={() => setIsFileDrawerOpen(false)}
        patient={drawerPatient}
        vitals={MOCK_VITALS}
        medicalHistories={MOCK_MEDICAL_HISTORIES}
        diagnoses={MOCK_DIAGNOSES}
        services={MOCK_SERVICES}
        prescriptions={MOCK_PRESCRIPTIONS}
        jobFlow={MOCK_JOB_FLOW}
      />

      {/* Forward / Assign Modal */}
      <AssignForwardModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        patient={forwardPatient}
        departments={MOCK_DEPARTMENTS}
        users={usersList}
        onAssignForward={handleForwardSuccess}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0f172a] text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center space-x-2.5 text-xs sm:text-sm animate-fade-up">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="text-gray-400 hover:text-white ml-2"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
