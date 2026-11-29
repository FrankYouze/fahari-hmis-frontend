import React, { useState } from 'react';
import {
  X,
  Stethoscope,
  GraduationCap,
  Sparkles,
  Star,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function DoctorDetail({ doctor, onClose, onBookNow }) {
  const [reviewIndex, setReviewIndex] = useState(0);

  if (!doctor) return null;

  const reviews = doctor.reviews || [
    {
      id: 1,
      author: "Verified Patient",
      rating: 5,
      comment: "Dr. Edwards was clear, caring, and professional. My skin improved quickly thanks to his treatment plan. Highly recommended!"
    }
  ];

  const currentReview = reviews[reviewIndex % reviews.length];

  const handleNextReview = () => {
    setReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <div className="w-[300px] lg:w-[320px] xl:w-[330px] flex-shrink-0 bg-white border-l border-gray-150 p-4 flex flex-col justify-between overflow-y-auto h-full text-xs select-none">
      <div>
        {/* Header Row */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-gray-900 tracking-tight">
            Detail Doctor
          </h2>
          <button
            onClick={onClose}
            className="w-5 h-5 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Big Doctor Portrait */}
        <div className="relative mb-3">
          <img
            src={doctor.avatar}
            alt={doctor.name}
            className="w-full h-44 rounded-2xl object-cover bg-gray-50 border border-gray-100"
          />
        </div>

        {/* Doctor Name & Rate */}
        <div className="mb-3">
          <h3 className="text-sm font-bold text-gray-900 tracking-tight">
            {doctor.name}
          </h3>
          <div className="flex items-center space-x-2 text-gray-500 mt-0.5">
            <div className="flex items-center space-x-1">
              <Stethoscope className="w-3 h-3 text-gray-400" />
              <span className="text-[11px] text-gray-500">{doctor.specialty}</span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-xs font-semibold text-gray-800">{doctor.rate}</span>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-3">
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-gray-900 mb-1">
            <GraduationCap className="w-3.5 h-3.5 text-gray-700" />
            <span>Experience</span>
          </div>
          <p className="text-[11px] leading-relaxed text-gray-500">
            {doctor.experience}
          </p>
        </div>

        {/* Speciality Section */}
        <div className="mb-3">
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-gray-900 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-gray-700" />
            <span>Speciality</span>
          </div>
          <ul className="text-[11px] text-gray-500 space-y-0.5 pl-1">
            {doctor.specialities &&
              doctor.specialities.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-gray-400 mr-1.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
          </ul>
        </div>

        {/* Reviews Section */}
        <div className="mb-4">
          <div className="text-xs font-semibold text-gray-900 mb-1">
            Reviews
          </div>

          {/* Star ratings */}
          <div className="flex items-center space-x-0.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-3 h-3 fill-amber-400 text-amber-400"
              />
            ))}
          </div>

          {/* Testimonial Quote Carousel */}
          <div className="relative border border-gray-150 rounded-xl p-2.5 bg-gray-50/40 text-[11px] text-gray-600 leading-relaxed pr-6">
            <p className="italic">
              "{currentReview.comment}"
            </p>

            {reviews.length > 1 && (
              <button
                onClick={handleNextReview}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border border-gray-200 shadow-none flex items-center justify-center text-gray-500 hover:text-black hover:border-gray-400 transition"
                title="Next review"
              >
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex items-center space-x-2 pt-2 border-t border-gray-100">
        <button
          onClick={() => onBookNow && onBookNow(doctor)}
          className="flex-1 bg-[hsl(215,80%,48%)] hover:bg-[hsl(215,80%,42%)] text-white text-xs font-medium py-2 px-3 rounded-xl text-center transition"
        >
          Book Now
        </button>
        <button
          onClick={() => alert(`Starting telemedicine chat with ${doctor.name}`)}
          className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-800 text-xs font-medium py-2 px-3 rounded-xl text-center transition"
        >
          Chat
        </button>
      </div>
    </div>
  );
}
