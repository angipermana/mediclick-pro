"use client";

import { Plus, Phone, Mail, MapPin, Clock, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="w-full bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 font-black">
              <Plus className="h-5 w-5 stroke-[3]" />
            </div>
            <div>
              <span className="text-base font-black text-white">
                MEDICLICK <span className="text-teal-400">PRO</span>
              </span>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Pusat layanan kesehatan modern terintegrasi dengan tim dokter spesialis dan fasilitas diagnostik mutakhir.
          </p>
          <div className="flex items-center gap-2 text-rose-400 font-bold bg-rose-950/40 border border-rose-500/30 px-3 py-1.5 rounded-xl w-fit">
            <Phone className="h-4 w-4" />
            <span>Panggilan Darurat: 1800-657-7000</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Layanan Medis</h4>
          <ul className="space-y-2">
            <li><a href="#services" className="hover:text-teal-400 transition">Bedah Umum & Rekonstruksi</a></li>
            <li><a href="#services" className="hover:text-teal-400 transition">Klinik Gigi & Estetika</a></li>
            <li><a href="#services" className="hover:text-teal-400 transition">Perawatan Kanker & Onkologi</a></li>
            <li><a href="#services" className="hover:text-teal-400 transition">Kardiovaskular & EKG Jantung</a></li>
            <li><a href="#services" className="hover:text-teal-400 transition">Apotik & Laboratorium 24 Jam</a></li>
          </ul>
        </div>

        {/* Col 3: Consulting Hours */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Jam Operasional</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
              <span>Senin - Jumat:</span>
              <span className="text-white font-semibold">08:00 - 21:00</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
              <span>Sabtu:</span>
              <span className="text-white font-semibold">08:00 - 17:00</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
              <span>Minggu / Libur:</span>
              <span className="text-amber-400 font-semibold">Khusus IGD 24 Jam</span>
            </div>
          </div>
        </div>

        {/* Col 4: Address & Map Preview */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Alamat Klinik</h4>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
              <span>Jl. Senopati Raya No. 88, Kebayoran Baru, Jakarta Selatan</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-teal-400 shrink-0" />
              <span>info@mediclick-pro.com</span>
            </div>
          </div>

          {/* Map Preview Box */}
          <div className="h-24 w-full rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] text-slate-500 font-medium">
            [ Interactive Google Maps Preview ]
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-4 px-4 sm:px-8 text-center text-[11px] text-slate-500">
        <p>© 2026 Mediclick Pro Healthcare Center. Built with Next.js & Tailwind CSS.</p>
      </div>
    </footer>
  );
}
