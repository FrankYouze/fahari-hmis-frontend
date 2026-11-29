import React, { useState } from 'react';
import { Search, SlidersHorizontal, Stethoscope, MessageSquare } from 'lucide-react';

export default function DoctorList({
  doctors = [],
  selectedDoctorId,
  onSelectDoctor,
  onBookDoctor
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const specialties = ['All', 'Dermatologist', 'Neurologist', 'Dentist', 'Psychiatris', 'General Practition', 'Cardiologist'];

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === 'All' || doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="flex-1 bg-white p-4 flex flex-col h-full overflow-hidden select-none">
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
          Doctor List
        </h2>

        <div className="flex items-center space-x-2">
          {/* Search Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search Doctor"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-48 sm:w-56 pl-3 pr-8 py-1.5 text-xs bg-white border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:border-[hsl(215,80%,48%)] focus:ring-1 focus:ring-[hsl(215,80%,48%)] transition"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Filter Button */}
          <div className="relative">
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition"
            >
              <span className="text-xs">Filter</span>
              <SlidersHorizontal className="w-3 h-3 text-gray-500" />
            </button>

            {/* Filter Dropdown */}
            {showFilterDropdown && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white border border-gray-200 rounded-xl p-1.5 shadow-lg z-50 text-xs">
                <div className="px-2.5 py-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                  Specialty
                </div>
                {specialties.map((spec) => (
                  <button
                    key={spec}
                    onClick={() => {
                      setSelectedSpecialty(spec);
                      setShowFilterDropdown(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition ${
                      selectedSpecialty === spec
                        ? 'bg-[hsl(215,80%,48%)] text-white font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Doctor Cards Grid (2 columns, auto scroll) */}
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-2">
          {filteredDoctors.map((doc) => {
            const isSelected = selectedDoctorId === doc.id;
            return (
              <div
                key={doc.id}
                onClick={() => onSelectDoctor(doc)}
                className={`bg-white border rounded-2xl p-3 flex flex-col justify-between transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[hsl(215,80%,48%)] ring-1 ring-[hsl(215,80%,48%)]'
                    : 'border-gray-200/90 hover:border-gray-300 hover:bg-gray-50/30'
                }`}
              >
                {/* Doctor Head Info */}
                <div className="flex items-start space-x-3 mb-3">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-14 h-16 rounded-xl object-cover bg-gray-100 flex-shrink-0 border border-gray-150"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-semibold text-gray-900 truncate">
                      {doc.name}
                    </h3>
                    <div className="flex items-center space-x-1.5 text-gray-500 mt-1">
                      <Stethoscope className="w-3 h-3 text-gray-400 flex-shrink-0" />
                      <span className="text-[11px] truncate">{doc.specialty}</span>
                    </div>
                    <div className="text-xs font-semibold text-gray-800 mt-1">
                      {doc.rate}
                    </div>
                  </div>
                </div>

                {/* Action Buttons Row */}
                <div className="flex items-center space-x-1.5 pt-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookDoctor && onBookDoctor(doc);
                    }}
                    className="flex-1 bg-[hsl(215,80%,48%)] hover:bg-[hsl(215,80%,42%)] text-white text-[11px] font-medium py-1.5 rounded-lg text-center transition"
                  >
                    Book Now
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDoctor(doc);
                    }}
                    className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-700 text-[11px] font-medium py-1.5 rounded-lg text-center transition"
                  >
                    Detail
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`Opening direct consultation chat with ${doc.name}`);
                    }}
                    title="Send Message"
                    className="w-7 h-7 flex-shrink-0 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-lg flex items-center justify-center transition"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-xs">
            No doctors found matching "{searchQuery}".
          </div>
        )}
      </div>
    </div>
  );
}
