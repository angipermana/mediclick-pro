"use client";

import { useState } from "react";
import { Stethoscope, Send, ChevronRight, ChevronLeft, Check } from "lucide-react";
import { BookingData } from "./BookingReceiptModal";

interface BookingWizardProps {
  onSuccess: (data: BookingData) => void;
}

export function BookingWizard({ onSuccess }: BookingWizardProps) {
  const [step, setStep] = useState(1);

  const [department, setDepartment] = useState("Klinik Gigi (Dental Care)");
  const [doctor, setDoctor] = useState("Dr. Budi Santoso, Sp.KG");
  const [date, setDate] = useState("2026-07-30");
  const [time, setTime] = useState("10:00");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const departments = [
    { name: "Klinik Gigi (Dental Care)", desc: "Pemeriksaan & estetika gigi" },
    { name: "Bedah Umum (General Surgery)", desc: "Konsultasi & operasi spesialis" },
    { name: "Penyakit Dalam (Oncology Care)", desc: "Perawatan kanker & organ dalam" },
    { name: "Spesialis Jantung (Cardiology)", desc: "Pemeriksaan EKG & jantung" },
    { name: "Spesialis Anak (Pediatrics)", desc: "Tumbuh kembang & vaksinasi" },
  ];

  const doctorsMap: Record<string, string[]> = {
    "Klinik Gigi (Dental Care)": ["Dr. Budi Santoso, Sp.KG", "Dr. Anita Wijaya, Sp.KGA"],
    "Bedah Umum (General Surgery)": ["Dr. Sarah Wijaya, Sp.B", "Dr. Hendra Gunawan, Sp.B"],
    "Penyakit Dalam (Oncology Care)": ["Dr. Ratna Sari, Sp.PD-KHOM", "Dr. Marcus Lee, Sp.PD"],
    "Spesialis Jantung (Cardiology)": ["Dr. Adrian Pratama, Sp.JP", "Dr. Linda Hartono, Sp.JP"],
    "Spesialis Anak (Pediatrics)": ["Dr. Angi Permana, Sp.A", "Dr. Rizky Ramadhan, Sp.A"],
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !phone) {
      alert("Harap isi nama lengkap dan nomor telepon WhatsApp Anda.");
      return;
    }

    const bookingCode = `MC-${Math.floor(100000 + Math.random() * 900000)}`;

    onSuccess({
      department,
      doctor,
      date,
      time,
      name,
      email,
      phone,
      notes,
      bookingCode,
    });
  }

  return (
    <div className="w-full rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xl">
      {/* Blue Header Accent Box */}
      <div className="rounded-2xl bg-blue-600 p-4 text-white mb-5 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-black uppercase tracking-wider">MAKE AN APPOINTMENT</h3>
            <p className="text-xs text-blue-100 mt-0.5">Call Hotline: (800) 345 6789</p>
          </div>
          <span className="text-xs font-bold bg-white text-blue-700 px-3 py-1 rounded-full shadow-sm">
            Step {step}/4
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-6">
        <div
          className="bg-blue-600 h-full transition-all duration-300"
          style={{ width: `${(step / 4) * 100}%` }}
        ></div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Select Department */}
        {step === 1 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              1. Pilih Spesialisasi / Departemen Medis:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {departments.map((dept) => (
                <button
                  key={dept.name}
                  type="button"
                  onClick={() => {
                    setDepartment(dept.name);
                    setDoctor(doctorsMap[dept.name]?.[0] || "Dr. Spesialis");
                  }}
                  className={`w-full flex items-center justify-between text-left p-3 rounded-xl border text-xs transition ${
                    department === dept.name
                      ? "border-blue-600 bg-blue-50 text-blue-900 font-bold shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <div>
                    <span className="block font-bold">{dept.name}</span>
                    <span className="text-[11px] text-slate-500">{dept.desc}</span>
                  </div>
                  {department === dept.name && <Check className="h-4 w-4 text-blue-600 stroke-[3]" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Doctor */}
        {step === 2 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              2. Pilih Dokter Spesialis ({department}):
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {(doctorsMap[department] || []).map((docName) => (
                <button
                  key={docName}
                  type="button"
                  onClick={() => setDoctor(docName)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-xs transition ${
                    doctor === docName
                      ? "border-blue-600 bg-blue-50 text-blue-900 font-bold shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600 font-bold">
                      <Stethoscope className="h-4 w-4" />
                    </div>
                    <span className="font-bold text-slate-900">{docName}</span>
                  </div>
                  {doctor === docName && <Check className="h-4 w-4 text-blue-600 stroke-[3]" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Select Date & Time */}
        {step === 3 && (
          <div className="space-y-4">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              3. Tentukan Tanggal & Jam Konsultasi:
            </label>
            <div className="space-y-3">
              <div>
                <span className="block text-[11px] font-semibold text-slate-600 mb-1">Tanggal Kunjungan:</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 font-semibold focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[11px] font-semibold text-slate-600 mb-1">Pilih Jam Sesi Praktik:</span>
                <div className="grid grid-cols-3 gap-2">
                  {["09:00", "10:30", "13:00", "15:30", "18:00", "19:30"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`py-2 rounded-lg border text-xs font-bold transition ${
                        time === t
                          ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {t} WIB
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Patient Info */}
        {step === 4 && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              4. Data Lengkap Pasien:
            </label>
            <div className="space-y-2.5">
              <div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Lengkap Pasien *"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="No. WhatsApp Pasien *"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Pasien (Opsional)"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium"
                />
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Keluhan Utama / Catatan Medis Singkat..."
                rows={2}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium"
              ></textarea>
            </div>
          </div>
        )}

        {/* Wizard Controls Navigation */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 transition"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Kembali</span>
            </button>
          ) : (
            <div></div>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-600/20"
            >
              <span>Lanjut</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-black text-white hover:from-blue-700 hover:to-indigo-700 transition shadow-lg shadow-blue-600/30"
            >
              <Send className="h-4 w-4" />
              <span>Konfirmasi Reservasi</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
