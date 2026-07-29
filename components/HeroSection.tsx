"use client";

import { ShieldCheck, Award, HeartPulse, Sparkles } from "lucide-react";
import { BookingWizard } from "./BookingWizard";
import { BookingData } from "./BookingReceiptModal";

interface HeroSectionProps {
  onBookingSuccess: (data: BookingData) => void;
}

export function HeroSection({ onBookingSuccess }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-20 border-b border-slate-200 bg-slate-50">
      {/* Light Gradient Ambient Glow */}
      <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-blue-400/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Side: Pitching Copywriting */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>Pusat Layanan Medis Terpercaya & Berteknologi Tinggi</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.15] tracking-tight">
            MEDICAL <span className="text-rose-600">&</span> TREATMENT <br />
            <span className="text-blue-600 font-bold">
              Landing Page Template
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed font-medium">
            Memberikan akses perawatan kesehatan komprehensif dari tim dokter spesialis berpengalaman. Dilengkapi dengan fasilitas laboratorium terpadu dan layanan gawat darurat 24 jam nonstop.
          </p>

          {/* Value Badges */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 font-bold border border-blue-200">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">Akreditasi A</span>
                <span className="text-[10px] text-slate-500">Standar Kemenkes</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 font-bold border border-rose-200">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">Dokter Utama</span>
                <span className="text-[10px] text-slate-500">Sub-Spesialis Senior</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 font-bold border border-indigo-200">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">IGD 24 Jam</span>
                <span className="text-[10px] text-slate-500">Ambulans Siaga</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Booking Wizard Card */}
        <div className="lg:col-span-5">
          <BookingWizard onSuccess={onBookingSuccess} />
        </div>
      </div>
    </section>
  );
}
