"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Slider images ─────────────────────────────────────────────────────────────
const sliderImages = [
  "/image copy 55.png",
  "/image copy 57.png",
  "/image copy 56.png",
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
  "SWIMMING POOL",
  "CLUBHOUSE",
  "JOGGING TRACK",
];

// ─── Amenity SVG Icons ──────────────────────────────────────────────────────────
function AmenityIcon({ label }: { label: string }) {
  const c = "#8b1a4a";
  const s = 32;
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
    case "SWIMMING POOL":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M2 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16" cy="6" r="2.5" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "CLUBHOUSE":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3 21h18M4 21V10l8-6 8 6v11" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="9" y="12" width="6" height="9" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "JOGGING TRACK":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="12" rx="9" ry="6" stroke={c} strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="4.5" ry="2.8" stroke={c} strokeWidth="1.3" />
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
        {[...Array(6)].map((_, i) => (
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
        rows={4}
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
export default function M3MGurgaonPage() {
  const [slide, setSlide] = useState(0);
  const prev = () => setSlide((s) => (s - 1 + sliderImages.length) % sliderImages.length);
  const next = () => setSlide((s) => (s + 1) % sliderImages.length);

  return (
    <main className="bg-[#f8f5ed] min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-[500px] sm:h-[600px] md:h-[750px]">
        <Image
          src="/image copy 58.png"
          alt="M3M Gurgaon"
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
          <span className="text-gray-800 font-semibold uppercase tracking-wide">M3M GURGAON</span>
        </div>
      </div>

      {/* ══ 2b. TYPE / AREA / PRICE CARDS ═══════════════════════════════════════ */}
      <section className="py-10 px-6 bg-[#2d2b45]">
        <div className="max-w-5xl mx-auto">
          <div className="border border-white/10 rounded-2xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Type card */}
              <div className="bg-[#1e1b2e] rounded-xl p-10 flex flex-col items-center gap-5">
                <p className="text-[#c9a84c] font-semibold text-lg tracking-wide">Type</p>
                <p className="text-white/80 text-sm tracking-widest">3 BHK+Study</p>
                <p className="text-white/80 text-sm tracking-widest">4 BHK</p>
              </div>

              {/* Saleable Area card */}
              <div className="bg-[#1e1b2e] rounded-xl p-10 flex flex-col items-center gap-5">
                <p className="text-[#c9a84c] font-semibold text-lg tracking-wide">Saleable Area</p>
                <p className="text-white/80 text-sm tracking-widest">1700-1800 Sq.Ft.</p>
                <p className="text-white/80 text-sm tracking-widest">2400 Sq.Ft.</p>
              </div>

              {/* Price card */}
              <div className="bg-[#1e1b2e] rounded-xl p-10 flex flex-col items-center gap-5">
                <p className="text-[#c9a84c] font-semibold text-lg tracking-wide">Price</p>
                <p className="text-white/80 text-sm tracking-widest">₹ 2.50 Cr* Onwards</p>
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
          <div className="relative flex-1 rounded-2xl overflow-hidden shadow-md min-h-[260px] md:min-h-[340px]">
            <Image
              src={sliderImages[slide]}
              alt={`M3M Gurgaon ${slide + 1}`}
              fill
              className="object-cover transition-all duration-500"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            {/* Search icon */}
            <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" stroke="#333" strokeWidth="2" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {/* Prev */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#8b1a4a]/80 hover:bg-[#8b1a4a] flex items-center justify-center text-white shadow transition"
              aria-label="Previous"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {/* Next */}
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#8b1a4a]/80 hover:bg-[#8b1a4a] flex items-center justify-center text-white shadow transition"
              aria-label="Next"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {sliderImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === slide ? "bg-[#8b1a4a] scale-125" : "bg-white/60"}`}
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

      {/* ══ 4. ABOUT DESCRIPTION + LAYOUT PLAN ═══════════════════════════════════ */}
      <section className="py-2 pb-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-3">
              M3M Gurgaon
            </h2>
            <h3 className="text-[#8b1a4a] text-xl font-light mb-6">Overview of the locality</h3>

            <div className="flex gap-3 md:gap-5 items-start mb-10">
              <span
                className="text-[#8b1a4a] font-serif font-bold leading-none shrink-0 hidden sm:block"
                style={{ fontSize: 60, lineHeight: 0.85 }}
              >
                M
              </span>
              <p className="text-gray-600 text-base leading-relaxed">
                3M India is one of North India&apos;s leading and most awarded real estate
                developers, renowned for delivering iconic residential, commercial, and mixed-use
                developments across Gurugram. Strategically located along the Golf Course Road
                Extension, Southern Peripheral Road, and Dwarka Expressway, M3M projects offer
                world-class architecture, premium finishes, and exceptional connectivity to Delhi
                and the IGI Airport. From luxury golf-facing residences and sky-high apartments to
                high-street retail and Grade-A office spaces, every M3M development is designed to
                deliver an elevated lifestyle and strong investment value with high rental yields.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              {/* Layout Plan header */}
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-800">Layout Plan</h3>
                <div className="w-12 h-0.5 bg-[#8b1a4a]" />
              </div>

              {/* Row 1: Master Plan + 3 BHK */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Master Plan */}
                <div>
                  <p className="text-gray-800 font-bold text-center text-lg mb-4">Master Plan</p>
                  <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50" style={{ height: 300 }}>
                    <Image
                      src="/image copy 59.png"
                      alt="Master Plan"
                      width={600}
                      height={300}
                      className="object-cover w-full h-full"
                      sizes="50vw"
                    />
                  </div>
                </div>

                {/* 3 BHK */}
                <div>
                  <p className="text-gray-800 font-bold text-center text-lg mb-4">3 BHK</p>
                  <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50" style={{ height: 300 }}>
                    <Image
                      src="/image copy 16.png"
                      alt="3 BHK Floor Plan"
                      width={600}
                      height={300}
                      className="object-contain w-full h-full"
                      sizes="50vw"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: 4 BHK (left-aligned, half width) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <p className="text-gray-800 font-bold text-center text-lg mb-4">4 BHK</p>
                  <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50" style={{ height: 300 }}>
                    <Image
                      src="/image copy 16.png"
                      alt="4 BHK Floor Plan"
                      width={600}
                      height={300}
                      className="object-contain w-full h-full"
                      sizes="50vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. ROOM AMENITIES ════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-bold text-gray-800">Room Amenities</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {amenities.map((a) => (
                <div
                  key={a}
                  className="flex flex-col items-center justify-center gap-3 py-7 px-3 rounded-xl border border-gray-200 hover:border-[#8b1a4a]/30 hover:shadow-sm transition-all bg-gray-50"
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

      {/* ══ 6. MAP ════════════════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Our Location</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200" style={{ height: 460 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.2!2d77.0989!3d28.4211!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1929a5a5a5a5%3A0xb5a5a5a5a5a5a5a5!2sM3M%20Gurgaon%2C%20Sector%2065%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="M3M Gurgaon – Sector 65, Gurugram, Haryana"
              />
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
