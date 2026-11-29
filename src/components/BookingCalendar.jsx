import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Paperclip } from 'lucide-react';
import { timeSlots, initialPatientConcerns } from '../data/mockData';

export default function BookingCalendar({
  selectedDate = 4,
  onSelectDate,
  selectedSlot = '08:00 AM',
  onSelectSlot,
}) {
  const [currentMonth, setCurrentMonth] = useState('June 2025');
  const [activeDate, setActiveDate] = useState(selectedDate);
  const [activeSlot, setActiveSlot] = useState(selectedSlot);
  const [concernsText, setConcernsText] = useState(initialPatientConcerns);

  // June 2025 days matrix (starts on Sunday June 1)
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const calendarDays = [
    { day: 1, isSun: true },
    { day: 2, isSun: false },
    { day: 3, isSun: false },
    { day: 4, isSun: false },
    { day: 5, isSun: false },
    { day: 6, isSun: false },
    { day: 7, isSun: false },
    { day: 8, isSun: true },
    { day: 9, isSun: false },
    { day: 10, isSun: false },
    { day: 11, isSun: false },
    { day: 12, isSun: false },
    { day: 13, isSun: false },
    { day: 14, isSun: false },
    { day: 15, isSun: true },
    { day: 16, isSun: false },
    { day: 17, isSun: false },
    { day: 18, isSun: false },
    { day: 19, isSun: false },
    { day: 20, isSun: false },
    { day: 21, isSun: false },
    { day: 22, isSun: true },
    { day: 23, isSun: false },
    { day: 24, isSun: false },
    { day: 25, isSun: false },
    { day: 26, isSun: false },
    { day: 27, isSun: false },
    { day: 28, isSun: false },
    { day: 29, isSun: true },
    { day: 30, isSun: false },
    { day: 31, isSun: false },
  ];

  const handleDateClick = (day) => {
    setActiveDate(day);
    if (onSelectDate) onSelectDate(day);
  };

  const handleSlotClick = (slot) => {
    if (!slot.available) return;
    setActiveSlot(slot.time);
    if (onSelectSlot) onSelectSlot(slot.time);
  };

  // Word counter for patient concerns
  const wordCount = concernsText.trim()
    ? concernsText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div className="w-[280px] lg:w-[290px] xl:w-[300px] flex-shrink-0 bg-white border-r border-gray-150 p-4 flex flex-col justify-between overflow-y-auto h-full text-xs select-none">
      <div>
        {/* Section Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
            Booking Appointment
          </h2>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-800">
            {currentMonth}
          </span>
          <div className="flex items-center space-x-1">
            <button className="w-5 h-5 rounded border border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-400 hover:text-gray-800 transition">
              <ChevronLeft className="w-3 h-3" />
            </button>
            <button className="w-5 h-5 rounded border border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-400 hover:text-gray-800 transition">
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Calendar Weekday Names */}
        <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[11px] font-medium">
          {daysOfWeek.map((day, idx) => (
            <div
              key={day}
              className={idx === 0 ? 'text-rose-400 font-semibold' : 'text-gray-400'}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center mb-4 text-[11px]">
          {calendarDays.map((item) => {
            const isSelected = activeDate === item.day;
            return (
              <button
                key={item.day}
                onClick={() => handleDateClick(item.day)}
                className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-[hsl(215,80%,48%)] text-white font-semibold'
                    : item.isSun
                    ? 'text-rose-400 hover:bg-gray-100 font-medium'
                    : 'text-gray-700 hover:bg-gray-100 font-medium'
                }`}
              >
                {item.day}
              </button>
            );
          })}
        </div>

        {/* Selected Date Time Slot Header */}
        <div className="text-xs font-semibold text-gray-800 mb-2">
          Wed, {activeDate} June 2025
        </div>

        {/* Time Slots Grid (2 columns) */}
        <div className="grid grid-cols-2 gap-1.5 mb-4">
          {timeSlots.map((slot) => {
            const isSelected = activeSlot === slot.time;
            const isAvailable = slot.available;

            return (
              <button
                key={slot.id}
                disabled={!isAvailable}
                onClick={() => handleSlotClick(slot)}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border text-center transition-all ${
                  !isAvailable
                    ? 'border-gray-100 text-gray-300 bg-gray-50/50 cursor-not-allowed'
                    : isSelected
                    ? 'border-[hsl(215,80%,48%)] bg-blue-50/60 text-[hsl(215,80%,48%)] font-semibold'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {slot.time}
              </button>
            );
          })}
        </div>

        {/* Patient Concerns Section */}
        <div className="mt-1">
          <div className="text-xs font-semibold text-gray-900 mb-1.5">
            Patient Concerns
          </div>

          <div className="border border-gray-200/90 rounded-xl p-2.5 bg-white relative transition-all focus-within:border-[hsl(215,80%,48%)]">
            <textarea
              value={concernsText}
              onChange={(e) => setConcernsText(e.target.value)}
              rows={4}
              className="w-full text-[11px] leading-relaxed text-gray-700 bg-transparent resize-none border-none focus:outline-none placeholder-gray-400"
              placeholder="Describe patient symptoms..."
            />

            {/* Bottom tools inside concerns card */}
            <div className="flex items-center justify-between pt-1 mt-1 border-t border-gray-100 text-gray-400">
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  title="Attach lab record / photo"
                  className="text-gray-400 hover:text-gray-700 transition"
                >
                  <Paperclip className="w-3.5 h-3.5" />
                </button>
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80"
                  alt="Attachment"
                  className="w-5 h-5 rounded object-cover border border-gray-200"
                  title="Attached symptom photo"
                />
              </div>
              <span className="text-[10px] text-gray-400">
                {wordCount} words
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
