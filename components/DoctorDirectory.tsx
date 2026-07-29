"use client";

import { useState } from "react";
import { Star, Clock, ChevronRight } from "lucide-react";

interface DoctorDirectoryProps {
  onSelectDoctor: (doctorName: string, department: string) => void;
}

export function DoctorDirectory({ onSelectDoctor }: DoctorDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const doctors = [
    {
      name: "Dr. Sarah Wijaya, Sp.B",
      dept: "Bedah Umum",
      title: "Dokter Spesialis Bedah Rekonstruksi",
      exp: "14+ Tahun",
      rating: "4.9",
      reviews: 142,
      schedule: "Senin - Kamis (09:00 - 14:00)",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Dr. Budi Santoso, Sp.KG",
      dept: "Klinik Gigi",
      title: "Spesialis Konservasi & Estetika Gigi",
      exp: "10+ Tahun",
      rating: "4.95",
      reviews: 189,
      schedule: "Selasa - Sabtu (10:00 - 17:00)",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Dr. Adrian Pratama, Sp.JP",
      dept: "Spesialis Jantung",
      title: "Konsultan Kardiovaskular & Intervensi",
      exp: "18+ Tahun",
      rating: "4.98",
      reviews: 210,
      schedule: "Senin, Rabu, Jumat (13:00 - 18:00)",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Dr. Maya Putri, Sp.A",
      dept: "Spesialis Anak",
      title: "Spesialis Kesehatan & Tumbuh Kembang Anak",
      exp: "11+ Tahun",
      rating: "4.92",
      reviews: 165,
      schedule: "Senin - Sabtu (08:00 - 13:00)",
      image: "https://images.unsplash.com/photo-1594824813566-8185b3774061?auto=format&fit=crop&q=80&w=400",
    },
  ];

  const filters = ["Semua", "Klinik Gigi", "Bedah Umum", "Spesialis Jantung", "Spesialis Anak"];

  const filteredDoctors =
    activeFilter === "Semua" ? doctors : doctors.filter((d) => d.dept === activeFilter);

  return (
    <section id="doctors" className="py-16 sm:py-24 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-100 border border-blue-200">
            Tim Medis Profesional
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Dokter Spesialis Terpercaya
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Tim dokter sub-spesialis terakreditasi dengan pengalaman puluhan tahun melayani pasien.
          </p>
        </div>

        {/* Department Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeFilter === f
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "bg-slate-100 border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDoctors.map((doc, i) => (
            <div
              key={i}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-blue-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Doctor Image Header */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold text-white bg-blue-600 px-2.5 py-0.5 rounded-full shadow-sm">
                    {doc.dept}
                  </span>
                </div>

                {/* Doctor Details */}
                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition">
                    {doc.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-tight font-medium">{doc.title}</p>

                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-200">
                    <span className="text-slate-500">Pengalaman: <strong className="text-slate-800">{doc.exp}</strong></span>
                    <span className="flex items-center gap-1 font-bold text-amber-500">
                      <Star className="h-3 w-3 fill-amber-400" />
                      {doc.rating}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-600 bg-white p-2 rounded-lg border border-slate-200 font-medium">
                    <Clock className="h-3 w-3 text-blue-600 shrink-0" />
                    <span className="truncate">{doc.schedule}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => onSelectDoctor(doc.name, doc.dept)}
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-300 hover:bg-blue-600 hover:text-white text-slate-800 py-2.5 text-xs font-bold transition shadow-sm"
                >
                  <span>Jadwalkan Konsultasi</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
