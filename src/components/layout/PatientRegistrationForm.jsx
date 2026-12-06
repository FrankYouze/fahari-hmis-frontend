import React, { useState } from 'react';
import { Calendar, Camera, Upload, X } from 'lucide-react';

const REGION_DISTRICTS = {
  'Dar es Salaam': ['Ilala', 'Kinondoni', 'Temeke', 'Ubungo', 'Kigamboni'],
  Arusha: ['Arusha City', 'Arusha Rural', 'Karatu', 'Meru', 'Monduli'],
  Mwanza: ['Ilemela', 'Nyamagana', 'Magu', 'Sengerema', 'Ukerewe'],
  Dodoma: ['Dodoma Urban', 'Bahi', 'Chamwino', 'Kondoa', 'Mpwapwa'],
  Mbeya: ['Mbeya City', 'Chunya', 'Kyela', 'Mbarali', 'Rungwe'],
  Morogoro: ['Morogoro Urban', 'Gairo', 'Kilosa', 'Mvomero', 'Ulanga'],
  Tanga: ['Tanga City', 'Handeni', 'Korogwe', 'Lushoto', 'Muheza'],
  Kilimanjaro: ['Moshi Urban', 'Hai', 'Mwanga', 'Rombo', 'Same']
};

export const INITIAL_PATIENT_FORM = {
  profileImage: '',
  firstName: '',
  middleName: '',
  lastName: '',
  title: '',
  dob: '',
  dobIso: '',
  gender: 'Male',
  nationalId: '',
  maritalStatus: '',
  occupation: '',
  bloodType: '',
  allergies: '',
  phone: '',
  email: '',
  address: '',
  country: 'Tanzania',
  region: '',
  district: '',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelationship: '',
  insuranceProvider: '',
  memberNumber: '',
  cardExpiry: '',
  employerName: '',
  voteNo: '',
  notes: '',
  anamnesis: '',
  department: 'NURSE'
};

export default function PatientRegistrationForm({
  onSubmit,
  onCancel,
  submitLabel = 'Save & Register Patient',
  showRouting = false
}) {
  const [form, setForm] = useState(INITIAL_PATIENT_FORM);

  const handleProfileImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, profileImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleDobIsoChange = (iso) => {
    if (!iso) {
      setForm({ ...form, dobIso: '', dob: '' });
      return;
    }
    const [yyyy, mm, dd] = iso.split('-');
    setForm({ ...form, dobIso: iso, dob: `${dd}/${mm}/${yyyy}` });
  };

  const handleDobTextChange = (val) => {
    let iso = form.dobIso;
    const match = val.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (match) {
      iso = `${match[3]}-${match[2]}-${match[1]}`;
    }
    setForm({ ...form, dob: val, dobIso: iso });
  };

  const handleRegionChange = (region) => {
    setForm({ ...form, region, district: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim()) return;
    if (onSubmit) {
      onSubmit(form);
    }
    setForm(INITIAL_PATIENT_FORM);
  };

  const districts = REGION_DISTRICTS[form.region] || [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-xs">
      {/* Top Row: Profile Image Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#f8fafd] rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#eef4ff] text-[#2a52be] flex items-center justify-center overflow-hidden shrink-0">
            {form.profileImage ? (
              <img
                src={form.profileImage}
                alt="Patient profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <Camera className="w-6 h-6" />
            )}
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-900">Patient Profile Photo</div>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Upload a clear portrait photo for patient identification (JPG or PNG)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label className="px-3.5 py-2 bg-white hover:bg-gray-50 text-gray-700 text-xs font-medium rounded-xl cursor-pointer inline-flex items-center gap-1.5 transition">
            <Upload className="w-3.5 h-3.5 text-[#2a52be]" />
            <span>{form.profileImage ? 'Change photo' : 'Upload photo'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleProfileImageChange}
              className="hidden"
            />
          </label>
          {form.profileImage && (
            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, profileImage: '' }))}
              className="px-3 py-2 bg-[#f0f3f8] hover:bg-rose-50 hover:text-rose-600 text-gray-600 text-xs rounded-xl inline-flex items-center gap-1 transition"
            >
              <X className="w-3.5 h-3.5" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </div>

      {/* Section 1: Personal Details */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">First Name *</label>
            <input
              type="text"
              required
              placeholder="First name"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Middle Name</label>
            <input
              type="text"
              placeholder="Middle name"
              value={form.middleName}
              onChange={(e) => setForm({ ...form, middleName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Last Name *</label>
            <input
              type="text"
              required
              placeholder="Last name"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Title</label>
            <select
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="">Title</option>
              <option value="Mr">Mr</option>
              <option value="Mrs">Mrs</option>
              <option value="Ms">Ms</option>
              <option value="Miss">Miss</option>
              <option value="Dr">Dr</option>
              <option value="Prof">Prof</option>
              <option value="Child">Child</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Date of Birth</label>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="dd/mm/yyyy"
                value={form.dob}
                onChange={(e) => handleDobTextChange(e.target.value)}
                className="w-full pl-3.5 pr-9 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
              />
              <input
                type="date"
                value={form.dobIso}
                onChange={(e) => handleDobIsoChange(e.target.value)}
                aria-label="Pick date of birth"
                className="absolute right-2 w-6 h-6 opacity-0 cursor-pointer"
              />
              <Calendar className="w-4 h-4 text-gray-400 absolute right-2.5 pointer-events-none" />
            </div>
            <p className="text-[10px] text-gray-400 mt-1">Type dd/mm/yyyy or pick from the calendar</p>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">National ID</label>
            <input
              type="text"
              placeholder="ID number"
              value={form.nationalId}
              onChange={(e) => setForm({ ...form, nationalId: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Marital Status</label>
            <select
              value={form.maritalStatus}
              onChange={(e) => setForm({ ...form, maritalStatus: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="">Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Occupation</label>
            <input
              type="text"
              placeholder="Occupation"
              value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Blood Type</label>
            <select
              value={form.bloodType}
              onChange={(e) => setForm({ ...form, bloodType: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="">Blood type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Allergies</label>
            <input
              type="text"
              placeholder="Known allergies"
              value={form.allergies}
              onChange={(e) => setForm({ ...form, allergies: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Contact Information */}
      <div className="space-y-4 pt-4 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-gray-900">Contact Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Phone</label>
            <input
              type="text"
              placeholder="+255 xxx xxx xxx"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Address</label>
            <input
              type="text"
              placeholder="Street address / Ward"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Country</label>
            <select
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="Tanzania">Tanzania</option>
              <option value="Kenya">Kenya</option>
              <option value="Uganda">Uganda</option>
              <option value="Rwanda">Rwanda</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Region</label>
            <select
              value={form.region}
              onChange={(e) => handleRegionChange(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="">Select region</option>
              {Object.keys(REGION_DISTRICTS).map((reg) => (
                <option key={reg} value={reg}>
                  {reg}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">District</label>
            <select
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="">Select district</option>
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Section 3: Emergency Contact */}
      <div className="space-y-4 pt-4 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-gray-900">Emergency Contact</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Contact Name</label>
            <input
              type="text"
              placeholder="Full name"
              value={form.emergencyName}
              onChange={(e) => setForm({ ...form, emergencyName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Contact Phone</label>
            <input
              type="text"
              placeholder="Phone number"
              value={form.emergencyPhone}
              onChange={(e) => setForm({ ...form, emergencyPhone: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Relationship</label>
            <input
              type="text"
              placeholder="e.g., Spouse, Parent"
              value={form.emergencyRelationship}
              onChange={(e) => setForm({ ...form, emergencyRelationship: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
        </div>
      </div>

      {/* Section 4: Insurance Information */}
      <div className="space-y-4 pt-4 border-t border-gray-100">
        <h3 className="text-xs font-semibold text-gray-900">Insurance Information</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Insurance Provider</label>
            <select
              value={form.insuranceProvider}
              onChange={(e) => setForm({ ...form, insuranceProvider: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
            >
              <option value="">Select provider</option>
              <option value="UNINSURED">Cash / Uninsured</option>
              <option value="NHIF">NHIF</option>
              <option value="STRATERGY">Strategis Insurance</option>
              <option value="JUBILEE">Jubilee Insurance</option>
              <option value="AAR">AAR Insurance</option>
              <option value="BRITAM">Britam</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Member Number</label>
            <input
              type="text"
              placeholder="Member number"
              value={form.memberNumber}
              onChange={(e) => setForm({ ...form, memberNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Card Expiry</label>
            <input
              type="date"
              placeholder="Expiry date"
              value={form.cardExpiry}
              onChange={(e) => setForm({ ...form, cardExpiry: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Employer Name</label>
            <input
              type="text"
              placeholder="Employer"
              value={form.employerName}
              onChange={(e) => setForm({ ...form, employerName: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Vote No</label>
            <input
              type="text"
              placeholder="Vote number"
              value={form.voteNo}
              onChange={(e) => setForm({ ...form, voteNo: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs font-mono text-gray-900"
            />
          </div>
          {showRouting && (
            <div>
              <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Route to Desk</label>
              <select
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-800"
              >
                <option value="NURSE">Triage Nurse</option>
                <option value="DOCTORS">Doctor OPD</option>
                <option value="LABORATORY">Laboratory</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Section 5: Notes & Anamnesis */}
      <div className="space-y-4 pt-4 border-t border-gray-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Notes</label>
            <textarea
              rows={3}
              placeholder="Anything staff should know about this patient"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900 resize-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-gray-700 mb-1.5">Anamnesis</label>
            <textarea
              rows={3}
              placeholder="Initial clinical history, chief complaints, and background..."
              value={form.anamnesis}
              onChange={(e) => setForm({ ...form, anamnesis: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#f0f3f8] rounded-xl border-0 text-xs text-gray-900 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-gray-600 bg-[#f0f3f8] hover:bg-gray-200 rounded-xl transition"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-5 py-2 text-xs font-semibold text-white bg-[#2a52be] hover:bg-[#2345a3] rounded-xl transition"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
