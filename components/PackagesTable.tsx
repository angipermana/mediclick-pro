"use client";

import { Check } from "lucide-react";

interface PackagesTableProps {
  onSelectPackage: (packageName: string) => void;
}

export function PackagesTable({ onSelectPackage }: PackagesTableProps) {
  const packages = [
    {
      name: "Basic Health Check",
      subtitle: "Pemeriksaan kesehatan rutin standar",
      price: "Rp 450.000",
      recommended: false,
      features: [
        "Konsultasi Dokter Umum",
        "Pemeriksaan Darah Lengkap (HB, Leukosit, LED)",
        "Pemeriksaan Urine Lengkap",
        "Pengukuran Tekanan Darah & Gula Darah Puasa",
        "Laporan Cetak Hasil Laboratorium",
      ],
    },
    {
      name: "Gold Executive Checkup",
      subtitle: "Paling populer untuk profesional & eksekutif",
      price: "Rp 1.250.000",
      recommended: true,
      features: [
        "Semua Fitur Paket Basic",
        "Konsultasi Dokter Spesialis Penyakit Dalam",
        "Pemeriksaan Profil Lipid Lengkap (Kolesterol)",
        "Pemeriksaan EKG Rekam Jantung Digital",
        "Rontgen Dada (Thorax X-Ray)",
        "Tes Fungsi Hati & Ginjal (SGOT, SGPT, Ureum, Kreatinin)",
      ],
    },
    {
      name: "Platinum Family Care",
      subtitle: "Perlindungan kesehatan keluarga komprehensif",
      price: "Rp 2.800.000",
      recommended: false,
      features: [
        "Semua Fitur Paket Gold Executive",
        "Konsultasi 2 Dokter Spesialis (Penyakit Dalam & Jantung)",
        "USG Abdomen & Treadmill Test Jantung",
        "Pemeriksaan Tumor Marker (Deteksi Dini Kanker)",
        "Voucher Diskon Obat Apotik 20%",
        "Layanan Konsultasi Telemedisin Bebas 1 Tahun",
      ],
    },
  ];

  return (
    <section id="packages" className="py-16 sm:py-24 border-b border-slate-200 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest px-3 py-1 rounded-full bg-blue-100 border border-blue-200">
            Paket Pemeriksaan Kesehatan
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Medical Check-up Komprehensif
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Pilih paket pemeriksaan sesuai kebutuhan kesehatan Anda dan keluarga dengan harga transparan.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                pkg.recommended
                  ? "border-2 border-blue-600 bg-white shadow-2xl md:-translate-y-2"
                  : "border border-slate-200 bg-white shadow-sm hover:shadow-md"
              }`}
            >
              {pkg.recommended && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold uppercase tracking-widest bg-rose-600 text-white px-3.5 py-1 rounded-full shadow-sm">
                  ★ Paling Populer (Recommended)
                </span>
              )}

              <div>
                <h3 className="text-xl font-black text-slate-900">{pkg.name}</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium min-h-[32px]">{pkg.subtitle}</p>

                <div className="my-6">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">{pkg.price}</span>
                  <span className="text-xs text-slate-500"> / pemeriksaan</span>
                </div>

                <div className="space-y-3 text-xs text-slate-700 border-t border-slate-100 pt-6 font-medium">
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-3 rounded-xl text-xs font-bold transition shadow-sm ${
                    pkg.recommended
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/20"
                      : "bg-slate-100 text-slate-800 hover:bg-blue-600 hover:text-white border border-slate-200"
                  }`}
                >
                  Pilih Paket Pemeriksaan
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
