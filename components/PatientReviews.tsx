"use client";

import { Star, Quote, ShieldCheck } from "lucide-react";

export function PatientReviews() {
  const reviews = [
    {
      name: "Bpk. Hendra Kusuma",
      treatment: "Operasi Bedah Umum & Perawatan Kanker",
      rating: 5,
      story: "Pelayanan di Mediclick Pro sangat profesional dan cepat. Dokter spesialis memberikan penjelasan penyakit secara detail sehingga keluarga merasa tenang.",
      date: "14 Juli 2026",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Ibu Ratna Dewi",
      treatment: "Pemeriksaan Gigi Estetika (Dental Care)",
      rating: 5,
      story: "Fasilitas klinik giginya sangat modern dan bersih. Penanganan gigi impaksi saya berjalan lancar tanpa rasa sakit berlebih. Sangat merekomendasikan!",
      date: "02 Juni 2026",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Ibu Siska Pratama",
      treatment: "Paket Gold Executive Checkup",
      rating: 5,
      story: "Hasil pemeriksaan laboratorium cepat keluar dan dijelaskan langsung oleh konsultan dokter penyakit dalam. Alur pendaftaran online sangat efisien.",
      date: "20 Mei 2026",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    },
  ];

  return (
    <section id="reviews" className="py-16 sm:py-24 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-100 border border-blue-200">
            Ulasan & Pengalaman Pasien
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Apa Kata Pasien Kami?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Komitmen kami adalah memberikan perawatan medis berstandar tinggi dengan keramahan sepenuh hati.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 hover:shadow-md transition shadow-sm"
            >
              <Quote className="absolute top-4 right-4 h-10 w-10 text-slate-300/60 pointer-events-none" />

              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed italic mb-6 font-medium">"{r.story}"</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="h-10 w-10 rounded-full object-cover border border-slate-300"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900">{r.name}</span>
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                  </div>
                  <span className="block text-[10px] text-slate-500 font-medium">{r.treatment}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
