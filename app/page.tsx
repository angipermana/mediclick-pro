"use client";

import { useState } from "react";
import { TopEmergencyBar } from "@/components/TopEmergencyBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsBar } from "@/components/StatsBar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { DoctorDirectory } from "@/components/DoctorDirectory";
import { PackagesTable } from "@/components/PackagesTable";
import { PatientReviews } from "@/components/PatientReviews";
import { Footer } from "@/components/Footer";
import { BookingReceiptModal, BookingData } from "@/components/BookingReceiptModal";

export default function Home() {
  const [bookingReceipt, setBookingReceipt] = useState<BookingData | null>(null);

  function handleBookingSuccess(data: BookingData) {
    setBookingReceipt(data);
  }

  function handleQuickBooking(serviceName: string) {
    const code = `MC-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingReceipt({
      department: serviceName,
      doctor: "Dr. Spesialis Senior Mediclick",
      date: "2026-07-30",
      time: "10:00",
      name: "Pasien Demo Client",
      email: "pasien@demo.com",
      phone: "081234567890",
      bookingCode: code,
    });
  }

  function handleDoctorBooking(doctorName: string, dept: string) {
    const code = `MC-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingReceipt({
      department: dept,
      doctor: doctorName,
      date: "2026-07-30",
      time: "11:30",
      name: "Pasien Demo Client",
      email: "pasien@demo.com",
      phone: "081234567890",
      bookingCode: code,
    });
  }

  function handlePackageBooking(packageName: string) {
    const code = `MC-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingReceipt({
      department: `Paket Check-up: ${packageName}`,
      doctor: "Tim Dokter Konsultan Laboratorium",
      date: "2026-07-30",
      time: "08:30",
      name: "Pasien Demo Client",
      email: "pasien@demo.com",
      phone: "081234567890",
      bookingCode: code,
    });
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* 1. Emergency Top Bar */}
      <TopEmergencyBar />

      {/* 2. Navigation Bar */}
      <Navbar
        onOpenBookingModal={() =>
          handleQuickBooking("Konsultasi Medis Umum")
        }
      />

      {/* 3. Hero Section with Interactive 4-Step Booking Wizard */}
      <HeroSection onBookingSuccess={handleBookingSuccess} />

      {/* 4. Trust Statistics Bar */}
      <StatsBar />

      {/* 5. Medical Services Interactive Grid */}
      <ServicesGrid onSelectService={handleQuickBooking} />

      {/* 6. Filterable Doctor Directory */}
      <DoctorDirectory onSelectDoctor={handleDoctorBooking} />

      {/* 7. Health Checkup Packages Comparison */}
      <PackagesTable onSelectPackage={handlePackageBooking} />

      {/* 8. Patient Reviews Carousel */}
      <PatientReviews />

      {/* 9. Interactive Footer */}
      <Footer />

      {/* Booking Receipt Digital Ticket Modal */}
      <BookingReceiptModal
        data={bookingReceipt}
        onClose={() => setBookingReceipt(null)}
      />
    </div>
  );
}
