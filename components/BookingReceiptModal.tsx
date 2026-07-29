"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Calendar, Clock, X, MessageSquare } from "lucide-react";


export interface BookingData {
  department: string;
  doctor: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  bookingCode: string;
}

interface BookingReceiptModalProps {
  data: BookingData | null;
  onClose: () => void;
}

export function BookingReceiptModal({ data, onClose }: BookingReceiptModalProps) {
  useEffect(() => {
    if (data) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [data]);

  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-600 mb-3">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
            Reservasi Berhasil Terkonfirmasi
          </span>
          <h3 className="mt-2 text-xl font-black text-slate-900">Tiket Periksa Digital</h3>
          <p className="text-xs text-slate-500 mt-1">
            Kode Tiket: <span className="font-mono font-bold text-blue-600">{data.bookingCode}</span>
          </p>
        </div>

        {/* Receipt Ticket Card */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs">
            <span className="text-slate-500">Spesialisasi & Dokter:</span>
            <span className="font-bold text-slate-900 text-right">{data.doctor}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs border-b border-slate-200 pb-3">
            <div>
              <span className="text-slate-500 block text-[10px]">TANGGAL KUNJUNGAN:</span>
              <span className="font-bold text-blue-600 flex items-center gap-1 mt-0.5">
                <Calendar className="h-3.5 w-3.5 text-blue-600" />
                {data.date}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">JAM JADWAL:</span>
              <span className="font-bold text-blue-600 flex items-center gap-1 mt-0.5">
                <Clock className="h-3.5 w-3.5 text-blue-600" />
                {data.time} WIB
              </span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Nama Pasien:</span>
              <span className="font-bold text-slate-900">{data.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">No. WhatsApp:</span>
              <span className="font-mono font-bold text-slate-900">{data.phone}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Departemen:</span>
              <span className="font-bold text-blue-600">{data.department}</span>
            </div>
          </div>

          {/* Barcode Mockup */}
          <div className="mt-3 border-t border-dashed border-slate-300 pt-3 flex flex-col items-center">
            <div className="h-10 w-full bg-white rounded flex items-center justify-center font-mono text-[10px] tracking-[6px] text-slate-700 border border-slate-200 shadow-inner">
              ||| | |||| || ||| |||| | |||
            </div>
            <span className="text-[10px] text-slate-500 mt-1">Tunjukkan barcode ini pada resepsionis klinik</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={() => {
              alert(`Simulasi WhatsApp Sent to ${data.phone}: Reservasi Anda di Mediclick Pro untuk ${data.doctor} pada ${data.date} jam ${data.time} telah terkonfirmasi.`);
            }}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-md transition"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Kirim Notifikasi WA</span>
          </button>
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
