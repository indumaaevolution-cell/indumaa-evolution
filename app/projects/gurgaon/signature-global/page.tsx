"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Slider images ─────────────────────────────────────────────────────────────
const sliderImages = [
  "/image copy 63.png",
  "/image copy 64.png",
  "/image copy 65.png",
  "/image copy 66.png",
];

// ─── Amenities ─────────────────────────────────────────────────────────────────
const amenities = [
  "CAFETERIA COURT",
  "POWER BACKUP",
  "LIFT",
  "SECURITY",
  "SERVICE LIFT",
  "VISITOR PARKING",
  "GYMNASIUM",
  "RAIN WATER HARVESTING",
  "AIR CONDITIONED",
  "EARTHQUAKE RESISTANT",
  "TIER-3 SECURITY SYSTEM",
  "LARGE OPEN SPACE",
  "GRAND ENTRANCE LOBBY",
  "KID PLAY AREA",
  "EVENT SPACE & AMPHITHEATRE",
];

// ─── Amenity SVG Icons ──────────────────────────────────────────────────────────
function AmenityIcon({ label }: { label: string }) {
  const c = "#8b1a4a";
  const s = 36;
  switch (label) {
    case "CAFETERIA COURT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M18 8h1a4 4 0 010 8h-1" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="6" y1="1" x2="6" y2="4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="10" y1="1" x2="10" y2="4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="14" y1="1" x2="14" y2="4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "POWER BACKUP":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8" />
          <line x1="12" y1="8" x2="12" y2="13" stroke={c} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1" fill={c} />
        </svg>
      );
    case "LIFT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke={c} strokeWidth="1.8" />
          <line x1="12" y1="3" x2="12" y2="21" stroke={c} strokeWidth="1.5" />
          <path d="M7 10l2-3 2 3" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 14l2 3 2-3" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "SECURITY":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="5" y="2" width="14" height="20" rx="2" stroke={c} strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "SERVICE LIFT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke={c} strokeWidth="1.8" />
          <path d="M9 10l3-3 3 3" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="12" y1="7" x2="12" y2="17" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "VISITOR PARKING":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="7" width="20" height="12" rx="2" stroke={c} strokeWidth="1.8" />
          <path d="M5 19v2M19 19v2" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M2 13h20" stroke={c} strokeWidth="1.5" />
          <circle cx="7" cy="16" r="1.5" fill={c} />
          <circle cx="17" cy="16" r="1.5" fill={c} />
        </svg>
      );
    case "GYMNASIUM":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <line x1="6" y1="12" x2="18" y2="12" stroke={c} strokeWidth="2" strokeLinecap="round" />
          <rect x="2" y="10" width="4" height="4" rx="1" stroke={c} strokeWidth="1.5" />
          <rect x="18" y="10" width="4" height="4" rx="1" stroke={c} strokeWidth="1.5" />
          <line x1="10" y1="12" x2="14" y2="12" stroke={c} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "RAIN WATER HARVESTING":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 14h16L12 2z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="6" y1="17" x2="6" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="10" y1="17" x2="10" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14" y1="17" x2="14" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="17" x2="18" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "AIR CONDITIONED":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="8" rx="2" stroke={c} strokeWidth="1.8" />
          <line x1="6" y1="17" x2="6" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="17" x2="12" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="17" x2="18" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="10" r="2" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "EARTHQUAKE RESISTANT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3 21h18M5 21V10l7-7 7 7v11" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="9" y="14" width="6" height="7" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "TIER-3 SECURITY SYSTEM":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L4 7v5c0 5.25 3.5 10.15 8 11.5C17.5 22.15 21 17.25 21 12V7l-9-4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "LARGE OPEN SPACE":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" />
          <rect x="13" y="3" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" />
          <rect x="3" y="13" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" />
          <rect x="13" y="13" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" />
        </svg>
      );
    case "GRAND ENTRANCE LOBBY":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3 21h18M5 21V8l7-5 7 5v13" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 21v-6h4v6" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "KID PLAY AREA":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="6" r="3" stroke={c} strokeWidth="1.8" />
          <path d="M9 12c0 0-2 2-2 5h10c0-3-2-5-2-5H9z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "EVENT SPACE & AMPHITHEATRE":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="14" rx="2" stroke={c} strokeWidth="1.8" />
          <line x1="3" y1="10" x2="21" y2="10" stroke={c} strokeWidth="1.3" />
          <line x1="3" y1="14" x2="21" y2="14" stroke={c} strokeWidth="1.3" />
          <line x1="8" y1="4" x2="8" y2="18" stroke={c} strokeWidth="1.3" />
          <line x1="16" y1="4" x2="16" y2="18" stroke={c} strokeWidth="1.3" />
        </svg>
      );
    default:
      return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8" /></svg>;
  }
}

// ─── Contact Form ───────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });
  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <div className="bg-[#1e1b2e] rounded-2xl p-7 flex flex-col gap-4 shadow-xl w-full">
      <div className="flex justify-center gap-1.5 mb-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="w-2 h-2 rounded-full bg-white/30 inline-block" />
        ))}
      </div>
      <h3 className="text-white text-center text-lg font-light tracking-wide">Fill the form below</h3>
      <div className="border-t border-white/10" />
      {(["name", "number", "email"] as const).map((field) => (
        <input
          key={field}
          name={field}
          value={form[field]}
          onChange={handle}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="bg-[#2a2640] text-white placeholder-gray-400 text-sm px-4 py-3 rounded-lg outline-none focus:ring-1 focus:ring-[#8b1a4a]"
        />
      ))}
      <textarea
        name="message"
        value={form.message}
        onChange={handle}
        placeholder="Message"
        rows={5}
        className="bg-[#2a2640] text-white placeholder-gray-400 text-sm px-4 py-3 rounded-lg outline-none focus:ring-1 focus:ring-[#8b1a4a] resize-none"
      />
      <button className="bg-[#8b1a4a] hover:bg-[#6b1535] text-white font-bold uppercase tracking-widest text-sm py-3 rounded-lg transition-colors mt-1 flex items-center justify-center gap-4">
        <span className="border-t border-white/30 flex-1" />
        SUBMIT
        <span className="border-t border-white/30 flex-1" />
      </button>
    </div>
  );
}

// ─── Chevron ───────────────────────────────────────────────────────────────────
function Chevron() {
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
      <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────
export default function SignatureGlobalPage() {
  const [slide, setSlide] = useState(0);
  const prev = () => setSlide((s) => (s - 1 + sliderImages.length) % sliderImages.length);
  const next = () => setSlide((s) => (s + 1) % sliderImages.length);

  return (
    <main className="bg-[#f8f5ed] min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-[500px] sm:h-[600px] md:h-[750px]">
        <Image
          src="/image copy 63.png"
          alt="Signature Global – Gurgaon"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/20" />
      </div>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">HOME</Link>
          <Chevron />
          <span className="font-medium uppercase tracking-wide">PAGES</span>
          <Chevron />
          <span className="text-gray-800 font-semibold uppercase tracking-wide">SIGNATURE GLOBAL</span>
        </div>
      </div>

      {/* ══ 2. TYPOLOGY / PRICE / SIZE CARDS ════════════════════════════════════ */}
      <section className="py-10 px-6 bg-[#2d2b45]">
        <div className="max-w-5xl mx-auto">
          <div className="border border-white/10 rounded-2xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Typology */}
              <div className="bg-[#1e1b2e] rounded-xl p-10 flex flex-col items-center gap-5">
                <p className="text-[#c9a84c] font-semibold text-lg tracking-wide">Typology</p>
                <p className="text-white/80 text-sm tracking-widest">3 BHK + Study</p>
              </div>

              {/* Starting Price */}
              <div className="bg-[#1e1b2e] rounded-xl p-10 flex flex-col items-center gap-5">
                <p className="text-[#c9a84c] font-semibold text-lg tracking-wide">Starting Price</p>
                <p className="text-white/80 text-sm tracking-widest">₹ 2.33 Cr</p>
              </div>

              {/* Size */}
              <div className="bg-[#1e1b2e] rounded-xl p-10 flex flex-col items-center gap-5">
                <p className="text-[#c9a84c] font-semibold text-lg tracking-wide">Size</p>
                <p className="text-white/80 text-sm tracking-widest">On Request</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ══ 3. IMAGE SLIDER + FORM ════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-stretch">

          {/* Slider */}
          <div className="relative flex-1 rounded-2xl overflow-hidden shadow-md min-h-[300px] md:min-h-[400px]">
            <Image
              src={sliderImages[slide]}
              alt={`Signature Global ${slide + 1}`}
              fill
              className="object-cover transition-all duration-500"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            {/* Search icon */}
            <button className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition">
              <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" stroke="#333" strokeWidth="2" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {/* Prev */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white shadow transition"
              aria-label="Previous"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {/* Next */}
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#8b1a4a]/80 hover:bg-[#8b1a4a] flex items-center justify-center text-white shadow transition"
              aria-label="Next"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/40 rounded-full px-3 py-1.5">
              {sliderImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`rounded-full transition-all ${
                    i === slide
                      ? "w-4 h-4 bg-[#8b1a4a]"
                      : "w-2.5 h-2.5 bg-white/50"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="w-full md:w-80 shrink-0">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ══ 4. ABOUT / DESCRIPTION ═══════════════════════════════════════════════ */}
      <section className="py-2 pb-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-3">
              Signature Global, Gurgaon – An Overview
            </h2>
            <h3 className="text-gray-400 text-xl font-light mb-7">Overview of the locality</h3>

            <div className="flex gap-3 md:gap-5 items-start">
              <span
                className="text-[#8b1a4a] font-serif font-bold leading-none shrink-0 hidden sm:block"
                style={{ fontSize: 64, lineHeight: 0.85 }}
              >
                E
              </span>
              <p className="text-gray-600 text-base leading-relaxed">
                stablished in recent years, Signature Global has rapidly made its mark in the
                Delhi NCR real-estate scene, particularly in Gurgaon. What began as a developer
                focused on affordable and mid-segment housing has expanded into premium and
                ultra-luxury offerings, with multiple projects now offering 3+ to 4.5 BHK
                apartments, independent floors, and high-rise towers. The company has acquired
                reputational strength for timely execution, quality delivery, and modern amenities
                that align with growing buyer expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5a. ROOM AMENITIES (full width) ══════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-bold text-gray-800">Room Amenities</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {amenities.map((a) => (
                <div
                  key={a}
                  className="flex flex-col items-center justify-center gap-4 py-8 px-3 rounded-xl border border-gray-200 hover:border-[#8b1a4a]/30 hover:shadow-sm transition-all bg-gray-50"
                >
                  <AmenityIcon label={a} />
                  <span className="text-[9px] font-bold tracking-widest text-gray-500 text-center leading-tight uppercase">
                    {a}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5b. MAP + FORM ═══════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">

          {/* Map */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Our Location</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200" style={{ height: 400 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.1!2d76.9105!3d28.3922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d3d5c8c5c5c5c%3A0x5c5c5c5c5c5c5c5c!2sSignature%20Global%20City%2092%2C%20Sector%2092%2C%20Gurugram%2C%20Haryana%20122505!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Signature Global City 92 – Sector 92, Gurugram, Haryana"
              />
            </div>
          </div>

          {/* Sticky form */}
          <div className="w-full md:w-80 shrink-0 md:sticky md:top-24">
            <ContactForm />
          </div>
        </div>
      </section>

    </main>
  );
}
