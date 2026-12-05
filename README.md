# 🐾 Arcanes — Entrenamiento y Psicología Canina

A mobile-first, responsive Single Page Application (SPA) designed and built for **Arcanes**, a canine training, behavior rehabilitation, and natural nutrition center in València, Spain.

🔗 **Live Demo:** [arcanes.vercel.app](https://arcanes-ten.vercel.app/)

![Arcanes Desktop and Mobile Preview](./public/gif_preview.gif)

---

## 📖 Overview

Local service businesses rely heavily on mobile traffic and fast, frictionless contact channels. This project replaces static brochure-style pages with an approachable, responsive web experience that guides dog owners through Arcanes' methodology, services, store, and direct contact options (form, phone, WhatsApp, and Google Maps).

---

## ✨ Key Features & Technical Highlights

- **Mobile-First Responsive Architecture:** Built from mobile viewports (`375px`) up to desktop (`1024px+`) using Tailwind CSS utility patterns and fluid spacing.
- **Adaptive Methodology Carousel:** Native CSS `scroll-snap` horizontal carousel on mobile (`85%` card peek) that transitions smoothly into multi-column grids on tablet (`md:`) and desktop (`lg:`) with zero heavy carousel dependencies.
- **Controlled Contact Form & Async State Machine:** Unified `useState` form management with explicit `idle`, `submitting`, `sent`, and `error` states, native HTML5 validation, accessible live regions (`role="status"` / `role="alert"`), and instant phone/WhatsApp fallbacks.
- **Cross-Device Color Consistency:** Configured `color-scheme: light only` across HTML metadata and CSS root rules to prevent mobile browsers from force-inverting the brand palette in OS dark mode.
- **Direct Local Conversion Channels:** Integrated click-to-call (`tel:`), WhatsApp quick links, embedded interactive Google Maps, and clear business hours.

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS (Mobile-first)
- **Form Delivery:** Web3Forms / Formspree
- **Deployment:** Vercel

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/arcanes-web.git](https://github.com/your-username/arcanes-web.git)
   cd arcanes-web
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run the development server**
   ```bash
   npm run dev
   ```
   To preview on a mobile device over the same Wi-Fi network:
   ```bash
    npm run dev -- --host
    ```

## 🌱 Future Improvements

- **Tienda Section (Natural Nutrition & Toys):** Add a dedicated *Tienda* section to showcase Arcanes' specialized canine nutrition products, toys, and store offerings.
- **Serverless Form Backend (`/api/contact`):** Migrate from the third-party form endpoint to a Vercel Serverless Function (e.g., using Resend) for server-side validation, custom email formatting, and tighter control over submission handling.
- **Mobile CTA & Conversion Refinements:** Re-evaluate adding a quick-action WhatsApp or click-to-call shortcut once real mobile visitor behavior is observed.