# Design Specification: Mediclick Pro Modern Medical Showcase

**Date:** 2026-07-29  
**Status:** Approved  
**Author:** Antigravity AI & User  

---

## 1. Overview & Goals

**Mediclick Pro** is a modern, high-conversion **Medical & Healthcare Web Application Showcase** built with Next.js 14+, Tailwind CSS, and Framer Motion / CSS micro-animations. It is designed specifically to serve as a high-impact demo application for pitching to private clinics, hospitals, and healthcare providers, deployable for free ($0/month) on Vercel.

---

## 2. Core Interactive Modules

1. **Header & Emergency Call Bar:**
   * Hospital Brand Logo with pulsating red cross indicator.
   * Emergency Hotline Badge (`24/7 Hotline: (800) 657-7000`).
   * `"Book Appointment"` CTA Button with smooth hover glow.

2. **Hero Section & Interactive Booking Wizard:**
   * Catchy Headline: *"Penyedia Layanan Kesehatan & Perawatan Medis Terpercaya"*
   * 4-Step Interactive Appointment Wizard:
     - Step 1: Select Department (General, Surgery, Dental Care, Oncology, Cardiology)
     - Step 2: Select Specialist Doctor
     - Step 3: Choose Date & Time
     - Step 4: Patient Details
   * **Simulated Instant Confirmation Modal:** Displays a professional digital appointment pass + simulated WhatsApp confirmation dispatch.

3. **Trust & Experience Statistics Bar:**
   * Animated counters: `15,000+` Happy Patients, `50+` Specialist Doctors, `25+` Years Experience, `99.8%` Satisfaction.

4. **Interactive Medical Services Showcase:**
   * Surgery, Dental Care, Cancer Care, 24/7 Pharmacy, Cardiology, Pediatrics.
   * Interactive service cards with hover scale effects, price range, and `"Book Service"` modal trigger.

5. **Doctor Directory with Department Filter:**
   * Filter doctors dynamically by department (All, Dental, Surgery, Cardiology).
   * Doctor card featuring photo, qualification, rating stars, schedule badges, and `"Schedule Visit"`.

6. **Medical Checkup Packages Comparison Table:**
   * Basic Health Check, Gold Executive Check, Platinum Family Care.
   * Rincian tes darah, ECG, EKG, konsultasi spesialis, harga, dan tombol *"Pilih Paket"*.

7. **Patient Reviews & Interactive Map Footer:**
   * Real patient star ratings & review stories carousel.
   * Address, emergency contact breakdown, and interactive map preview.

---

## 3. Tech Stack & Animation System

- **Framework:** Next.js 14+ (App Router, TypeScript)
- **Styling:** Tailwind CSS + Glassmorphism Design System
- **Animations:** Framer Motion & CSS Micro-animations (Smooth scroll, glowing pulses, floating cards, tab transitions)
- **Deployment:** Vercel ($0/month free hosting)

---

## 4. Verification Plan

- **Interactive Test:** Verify multi-step booking wizard progresses smoothly and opens receipt modal on submission.
- **Filter Test:** Verify Doctor directory filters update doctor cards immediately.
- **Build Verification:** Run `npm run build` to confirm 0 TypeScript or linting errors.
