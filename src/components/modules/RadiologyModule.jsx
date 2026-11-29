import React, { useState } from 'react';
import {
  Scan,
  CheckCircle2,
  FileText,
  Eye,
  Send,
  Upload,
  Camera
} from 'lucide-react';

const INITIAL_IMAGING = [
  { id: 'IMG-001', service: 'Chest X-Ray (PA View)', patient: 'CLAUDIA KAMILI KOMBE', mrn: '10 05 21', visit_id: 'V-881', date: '2026-11-28', doctor: 'Dr. Stanslaus Nsemiwe', payer: 'UNINSURED', price: 25000, status: 'Pending Review', report: '' },
  { id: 'IMG-002', service: 'Abdominal Ultrasound 2D', patient: 'AMINA SALUM SAID', mrn: '24 05 21', visit_id: 'V-882', date: '2026-11-28', doctor: 'Dr. Stanslaus Nsemiwe', payer: 'NHIF', price: 45000, status: 'Report Signed', report: 'Liver normal size and echogenicity, no focal lesions. Gallbladder wall thin. Both kidneys normal size. No peritoneal fluid.' },
  { id: 'IMG-003', service: 'Pelvic Ultrasound (Obstetric)', patient: 'REHEMA JOHN SHAYO', mrn: '62 05 21', visit_id: 'V-886', date: '2026-11-28', doctor: 'Dr. Stanslaus Nsemiwe', payer: 'NHIF', price: 40000, status: 'Pending Review', report: '' },
  { id: 'IMG-004', service: 'C-Spine AP/Lateral X-Ray', patient: 'JOHN MICHAEL MWANGI', mrn: '41 05 21', visit_id: 'V-884', date: '2026-11-28', doctor: 'Dr. Floyd Miles', payer: 'STRATERGY', price: 30000, status: 'Report Signed', report: 'Vertebral body heights and alignment maintained. No acute traumatic fracture or subluxation.' }
];

export default function RadiologyModule({
  onOpenPatientFile,
  onAssignForward,
  showToast
}) {
  const [imagingList, setImagingList] = useState(INITIAL_IMAGING);
  const [selectedScan, setSelectedScan] = useState(INITIAL_IMAGING[0]);
  const [reportText, setReportText] = useState(INITIAL_IMAGING[0]?.report || '');

  const triggerToast = (msg) => {
    if (showToast) showToast(msg);
  };

  const handleSelectScan = (scan) => {
    setSelectedScan(scan);
    setReportText(scan.report || '');
  };

  const handleSaveReport = (e) => {
    e.preventDefault();
    if (!reportText) return;
    const updated = imagingList.map(s =>
      s.id === selectedScan.id ? { ...s, report: reportText, status: 'Report Signed' } : s
    );
    setImagingList(updated);
    setSelectedScan({ ...selectedScan, report: reportText, status: 'Report Signed' });
    triggerToast(`Radiologist report electronically signed for ${selectedScan.patient}`);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 tracking-tight">Radiology & Medical Imaging</h1>
          <p className="text-xs text-gray-500 font-normal">Digital X-Ray, diagnostic ultrasound, DICOM imaging, and radiologist reports</p>
        </div>
      </div>

      {/* Main 2-Column Working Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Imaging Orders Queue */}
        <div className="bg-white rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-semibold text-gray-900">Imaging Orders</span>
            <span className="text-[10px] text-gray-400 font-normal">{imagingList.length} scans</span>
          </div>

          <div className="space-y-2">
            {imagingList.map(scan => {
              const isSelected = selectedScan?.id === scan.id;
              return (
                <div
                  key={scan.id}
                  onClick={() => handleSelectScan(scan)}
                  className={`p-3 rounded-xl cursor-pointer transition ${
                    isSelected
                      ? 'bg-[#eef4ff] text-[#2a52be]'
                      : 'bg-[#f0f3f8] hover:bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-mono font-medium">{scan.id}</span>
                    <span className={`px-2 py-0.2 rounded-full text-[9px] font-normal ${
                      scan.status === 'Report Signed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                    }`}>
                      {scan.status}
                    </span>
                  </div>
                  <div className="font-medium text-xs truncate">{scan.service}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{scan.patient} &bull; {scan.mrn}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Columns: Imaging Report Desk */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 space-y-4">
          {selectedScan ? (
            <form onSubmit={handleSaveReport} className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">{selectedScan.service}</h2>
                  <p className="text-xs text-gray-400 font-normal">
                    Patient: <strong className="text-gray-700">{selectedScan.patient}</strong> &bull; MRN: {selectedScan.mrn} &bull; Ordered by: {selectedScan.doctor}
                  </p>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  selectedScan.status === 'Report Signed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                }`}>
                  {selectedScan.status}
                </span>
              </div>

              {/* DICOM viewer preview simulator card */}
              <div className="p-6 bg-[#f0f3f8] rounded-2xl flex flex-col items-center justify-center text-center">
                <Camera className="w-8 h-8 text-[#2a52be] mb-2" />
                <div className="text-xs font-medium text-gray-800">Digital DICOM Radiograph Frame</div>
                <p className="text-[11px] text-gray-400 mt-0.5">High-resolution PACS viewer linked &bull; Calibration verified</p>
                <button
                  type="button"
                  onClick={() => triggerToast("Launching PACS DICOM Viewer...")}
                  className="mt-3 px-3.5 py-1.5 bg-white hover:bg-gray-50 text-gray-700 text-xs font-normal rounded-xl shadow-2xs"
                >
                  Open PACS Viewer
                </button>
              </div>

              {/* Report Input */}
              <div>
                <label className="block text-[11px] font-medium text-gray-600 mb-1">Radiologist Descriptive Findings & Impression *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter detailed radiological impression, organ dimensions, and conclusions..."
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  className="w-full px-3 py-2 bg-[#f0f3f8] rounded-xl border-0 text-xs font-normal resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-gray-400 font-normal">
                  Electronically signed by Yekonia Mkude (BSc Radiography)
                </span>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2a52be] hover:bg-[#2345a3] text-white text-xs font-normal rounded-xl transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Sign & Save Report</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              Select an imaging scan to write report.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
