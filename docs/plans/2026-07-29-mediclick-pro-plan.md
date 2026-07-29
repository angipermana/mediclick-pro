# Mediclick Pro Modern Medical Showcase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modern, high-conversion Medical & Healthcare Web Application Showcase (Mediclick Pro) using Next.js 14+, Tailwind CSS, Lucide Icons, and Framer Motion micro-animations, optimized for $0 Vercel deployment and client pitching.

**Architecture:** Next.js 14+ App Router with TypeScript, custom Glassmorphism Medical UI design system, interactive booking wizard, filterable doctor directory, pricing packages table, and animated statistics.

**Tech Stack:** Next.js 14+, TypeScript, Tailwind CSS, Framer Motion, Lucide React Icons, clsx, tailwind-merge.

## Global Constraints
- Framework: Next.js 14+ App Router with TypeScript
- Project Directory: `/home/angi/project/mediclick-pro`
- Theme: Clean Clinical Teal (`#0D9488`) & Deep Navy Blue (`#0F172A`)
- Animations: Framer Motion micro-interactions & smooth transitions

---

### Task 1: Project Scaffolding & Dependencies

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `app/layout.tsx`, `app/page.tsx`

- [ ] **Step 1: Initialize Next.js project in `/home/angi/project/mediclick-pro`**
Run:
```bash
npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm
```

- [ ] **Step 2: Install dependencies**
Run:
```bash
npm install lucide-react framer-motion clsx tailwind-merge canvas-confetti @types/canvas-confetti
```

- [ ] **Step 3: Verify initial build**
Run: `npm run build`
Expected: Compiled successfully with zero errors.

---

### Task 2: Design System & Header Component

**Files:**
- Create: `components/Navbar.tsx`
- Create: `components/TopEmergencyBar.tsx`

- [ ] **Step 1: Create TopEmergencyBar.tsx**
Emergency hotline badge (`24/7 Hotline: (800) 657-7000`), opening hours, and location snippet.

- [ ] **Step 2: Create Navbar.tsx**
Sticky navbar with brand logo (`+ MEDICLICK PRO`), navigation links with smooth scroll anchors, and glowing `"Book Appointment"` CTA button.

---

### Task 3: Hero Section & 4-Step Interactive Booking Wizard

**Files:**
- Create: `components/HeroSection.tsx`
- Create: `components/BookingWizard.tsx`
- Create: `components/BookingReceiptModal.tsx`

- [ ] **Step 1: Create BookingWizard.tsx**
4-step form:
- Step 1: Choose Department (General, Surgery, Dental, Oncology, Cardiology)
- Step 2: Choose Specialist Doctor
- Step 3: Date & Time picker
- Step 4: Patient Info (Name, Email, Phone, Symptoms)

- [ ] **Step 2: Create BookingReceiptModal.tsx**
Modal displaying appointment confirmation ticket + WhatsApp receipt simulation.

- [ ] **Step 3: Assemble HeroSection.tsx**
Hero headline, badges, doctor photo background, and embedded Booking Wizard.

---

### Task 4: Stats Counter Bar & Medical Services Grid

**Files:**
- Create: `components/StatsBar.tsx`
- Create: `components/ServicesGrid.tsx`

- [ ] **Step 1: Create StatsBar.tsx**
Animated statistics counters (15,000+ Happy Patients, 50+ Doctors, 25+ Years, 99.8% Rating).

- [ ] **Step 2: Create ServicesGrid.tsx**
Interactive cards for Surgery, Dental Care, Oncology, 24/7 Pharmacy, Cardiology, Pediatrics with hover zoom, price tags, and booking modal triggers.

---

### Task 5: Filterable Doctor Directory & Checkup Packages Table

**Files:**
- Create: `components/DoctorDirectory.tsx`
- Create: `components/PackagesTable.tsx`

- [ ] **Step 1: Create DoctorDirectory.tsx**
Filterable doctor cards by department with ratings, experience, schedule badges, and quick appointment modal trigger.

- [ ] **Step 2: Create PackagesTable.tsx**
Comparison cards for Basic Health Checkup, Gold Executive, Platinum Family Care with feature checklists and booking triggers.

---

### Task 6: Patient Reviews & Emergency Map Footer

**Files:**
- Create: `components/PatientReviews.tsx`
- Create: `components/Footer.tsx`

- [ ] **Step 1: Create PatientReviews.tsx**
Testimonials carousel with star ratings and patient stories.

- [ ] **Step 2: Create Footer.tsx**
Comprehensive footer with emergency contact breakdown, operating hours, quick links, and interactive map preview.

---

### Task 7: Page Assembly & Build Verification

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Assemble main page in `app/page.tsx`**
Combine TopEmergencyBar, Navbar, HeroSection, StatsBar, ServicesGrid, DoctorDirectory, PackagesTable, PatientReviews, and Footer with Framer Motion scroll animations.

- [ ] **Step 2: Verify production build**
Run: `npm run build`
Expected: Success with 0 errors.
