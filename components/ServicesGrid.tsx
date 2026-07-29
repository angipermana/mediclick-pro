"use client";

import { Scissors, Smile, Activity, Pill, Heart, Baby, ArrowRight } from "lucide-react";

interface ServicesGridProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesGrid({ onSelectService }: ServicesGridProps) {
  const services = [
    {
      id: "surgery",
      title: "General & Cosmetic Surgery",
      desc: "Layanan bedah umum, rekonstruksi, dan tindakan kosmetik dengan teknologi minimally invasive.",
      icon: <Scissors className="h-6 w-6 text-blue-600" />,
      tag: "24/7 Ruang Operasi",
      price: "Mulai Rp 1.500.000",
    },
    {
      id: "dental",
      title: "Dental & Oral Care",
      desc: "Pemeriksaan kesehatan gigi, perawatan estetika, veneer, dan pembedahan gigi bungsu oleh dokter spesialis.",
      icon: <Smile className="h-6 w-6 text-blue-600" />,
      tag: "Fasilitas Laser Gigi",
      price: "Mulai Rp 250.000",
    },
    {
      id: "oncology",
      title: "Oncology & Cancer Care",
      desc: "Perawatan kanker komprehensif dari deteksi dini, konsultasi imunoterapi, hingga ruang kemoterapi steril.",
      icon: <Activity className="h-6 w-6 text-blue-600" />,
      tag: "Deteksi Dini Kanker",
      price: "Konsultasi Spesialis",
    },
    {
      id: "pharmacy",
      title: "24/7 Pharmacy & Lab",
      desc: "Layanan apotik 24 jam dengan ketersediaan obat lengkap serta tes darah laboratorium hasil cepat.",
      icon: <Pill className="h-6 w-6 text-blue-600" />,
      tag: "Layanan Antar Obat",
      price: "Resep Resmi",
    },
    {
      id: "cardiology",
      title: "Cardiology & Heart Care",
      desc: "Pemeriksaan EKG, Echocardiography, dan penanganan kesehatan jantung oleh konsultan kardiovaskular.",
      icon: <Heart className="h-6 w-6 text-blue-600" />,
      tag: "EKG & Treadmill Test",
      price: "Mulai Rp 500.000",
    },
    {
      id: "pediatrics",
      title: "Pediatrics & Child Care",
      desc: "Konsultasi tumbuh kembang anak, vaksinasi lengkap, dan penanganan kesehatan bayi hingga remaja.",
      icon: <Baby className="h-6 w-6 text-blue-600" />,
      tag: "Vaksinasi Lengkap",
      price: "Mulai Rp 300.000",
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-100 border border-blue-200">
            Layanan Medis Unggulan
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            BEST SERVICES <span className="text-rose-600">EVER</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Beberapa layanan kesehatan dan perawatan medis terbaik yang kami sediakan untuk Anda.
          </p>
        </div>

        {/* Services Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 hover:border-blue-500 hover:shadow-xl transition-all duration-300 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 group-hover:scale-110 transition">
                    {s.icon}
                  </div>
                  <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
                    {s.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{s.desc}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">{s.price}</span>
                <button
                  onClick={() => onSelectService(s.title)}
                  className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition group-hover:translate-x-1"
                >
                  <span>Reservasi</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
