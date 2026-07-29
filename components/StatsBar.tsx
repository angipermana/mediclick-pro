"use client";

import { Users, Stethoscope, Building2, Smile } from "lucide-react";

export function StatsBar() {
  const stats = [
    { label: "Pasien Terlayani", value: "15,000+", icon: <Users className="h-6 w-6 text-blue-600" /> },
    { label: "Dokter Spesialis Senior", value: "50+", icon: <Stethoscope className="h-6 w-6 text-blue-600" /> },
    { label: "Tahun Pengalaman", value: "25+", icon: <Building2 className="h-6 w-6 text-blue-600" /> },
    { label: "Tingkat Kepuasan Pasien", value: "99.8%", icon: <Smile className="h-6 w-6 text-blue-600" /> },
  ];

  return (
    <div className="w-full bg-white border-b border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 border border-blue-200 shrink-0">
              {item.icon}
            </div>
            <div>
              <span className="block text-2xl font-black text-slate-900 tracking-tight">{item.value}</span>
              <span className="text-xs text-slate-500 font-bold">{item.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
