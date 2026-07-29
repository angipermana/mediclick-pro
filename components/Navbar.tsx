"use client";

import { useState } from "react";
import { Plus, Calendar, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenBookingModal: () => void;
}

export function Navbar({ onOpenBookingModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Layanan Medis", href: "#services" },
    { name: "Tim Dokter", href: "#doctors" },
    { name: "Paket Check-Up", href: "#packages" },
    { name: "Testimoni Pasien", href: "#reviews" },
    { name: "Kontak & Lokasi", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black shadow-md shadow-blue-500/20 group-hover:scale-105 transition">
            <Plus className="h-6 w-6 stroke-[3]" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-slate-900">
              MEDICLICK <span className="text-rose-600">PRO</span>
            </span>
            <span className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
              Medical & Healthcare Center
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold text-slate-700 hover:text-blue-600 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenBookingModal}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-600/20 transition active:scale-95"
          >
            <Calendar className="h-4 w-4" />
            <span>Buat Janji Temu</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-blue-600"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs font-bold text-slate-700 hover:text-blue-600 py-1"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBookingModal();
            }}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white"
          >
            <Calendar className="h-4 w-4" />
            <span>Buat Janji Temu</span>
          </button>
        </div>
      )}
    </nav>
  );
}
