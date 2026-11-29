import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Clock, User, ShieldCheck } from 'lucide-react';

export default function BookingModal({
  isOpen,
  onClose,
  doctor,
  selectedDate,
  selectedSlot,
  onConfirm
}) {
  const [patientName, setPatientName] = useState('Claudia Kamili Kombe');
  const [mrnNumber, setMrnNumber] = useState('4 05 21');
  const [payerType, setPayerType] = useState('Cash'); // Cash / NHIF / Jubilee
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen || !doctor) return null;

  const handleBooking = () => {
    setConfirmed(true);
    setTimeout(() => {
      if (onConfirm) onConfirm();
      setConfirmed(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4 select-none">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-5 relative animate-in fade-in zoom-in-95 duration-150">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {confirmed ? (
          <div className="py-8 text-center flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-[hsl(215,80%,48%)] mb-3 animate-bounce" />
            <h3 className="text-base font-bold text-gray-900 mb-1">
              Appointment Confirmed!
            </h3>
            <p className="text-xs text-gray-500">
              Task forwarded to OPD reception & doctor triage.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[hsl(215,80%,48%)] text-white flex items-center justify-center font-bold text-sm">
                F
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Fahari HMIS — Confirm Booking
                </h3>
                <p className="text-[11px] text-gray-500">
                  Department of {doctor.specialty}
                </p>
              </div>
            </div>

            {/* Doctor Info Card */}
            <div className="bg-gray-50 border border-gray-150 rounded-xl p-3 flex items-center space-x-3 mb-3">
              <img
                src={doctor.avatar}
                alt={doctor.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="text-xs">
                <div className="font-semibold text-gray-900">{doctor.name}</div>
                <div className="text-gray-500 text-[11px]">{doctor.specialty}</div>
                <div className="text-[hsl(215,80%,48%)] font-semibold text-[11px]">
                  Rate: {doctor.rate}
                </div>
              </div>
            </div>

            {/* Date & Time pills */}
            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="border border-gray-200 rounded-lg p-2 bg-white flex items-center space-x-2">
                <Calendar className="w-3.5 h-3.5 text-gray-500" />
                <span className="text-[11px] font-medium text-gray-800">
                  Wed, {selectedDate} June 2025
                </span>
              </div>
              <div className="border border-gray-200 rounded-lg p-2 bg-white flex items-center space-x-2">
                <Clock className="w-3.5 h-3.5 text-gray-500" />
                <span className="text-[11px] font-medium text-gray-800">
                  {selectedSlot}
                </span>
              </div>
            </div>

            {/* Patient Details */}
            <div className="space-y-2 mb-4 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">
                  Patient Name
                </label>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 border border-gray-200 rounded-lg focus:border-[hsl(215,80%,48%)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Patient MRN
                  </label>
                  <input
                    type="text"
                    value={mrnNumber}
                    onChange={(e) => setMrnNumber(e.target.value)}
                    className="w-full text-xs px-2.5 py-1.5 border border-gray-200 rounded-lg focus:border-[hsl(215,80%,48%)]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-gray-600 mb-1">
                    Payer Category
                  </label>
                  <select
                    value={payerType}
                    onChange={(e) => setPayerType(e.target.value)}
                    className="w-full text-xs px-2 py-1.5 border border-gray-200 rounded-lg focus:border-[hsl(215,80%,48%)] bg-white"
                  >
                    <option value="Cash">Cash / Uninsured</option>
                    <option value="NHIF">NHIF Card</option>
                    <option value="Jubilee">Jubilee Insurance</option>
                    <option value="Strategis">Strategis Insurance</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={onClose}
                className="flex-1 border border-gray-200 py-2 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleBooking}
                className="flex-1 bg-[hsl(215,80%,48%)] hover:bg-[hsl(215,80%,42%)] py-2 rounded-xl text-xs font-medium text-white transition"
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
