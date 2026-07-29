"use client";

import { PhoneCall, Clock, MapPin, ShieldCheck } from "lucide-react";

export function TopEmergencyBar() {
  return (
    <div className="w-full bg-slate-900 border-b border-slate-800 text-slate-200 text-xs py-2 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Emergency Hotline */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 font-bold text-white bg-rose-600 px-3 py-0.5 rounded-full animate-pulse shadow-sm">
            <PhoneCall className="h-3.5 w-3.5" />
            24/7 Emergency: (800) 657-7000
          </span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:flex items-center gap-1 text-slate-300">
            <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
            RS Terakreditasi Paripurna Kemenkes
          </span>
        </div>

        {/* Hours & Location */}
        <div className="flex items-center gap-4 text-slate-300">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-blue-400" />
            <span>Senin - Sabtu: 08:00 - 21:00 WIB</span>
          </div>
          <div className="hidden sm:flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-blue-400" />
            <span>Jakarta Selatan, Indonesia</span>
          </div>
        </div>
      </div>
    </div>
  );
}
