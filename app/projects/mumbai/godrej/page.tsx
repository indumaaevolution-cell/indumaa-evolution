"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────

const sliderImages = [
  "/image copy 60.png",
  "/image copy 61.png",
  "/image copy 62.png",
];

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
  "FIRE FIGHTING EQUIPMENT",
];

// ─── Amenity Icons ─────────────────────────────────────────────────────────────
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
          <rect x="6" y="11" width="12" height="10" rx="2" stroke={c} strokeWidth="1.8" />
          <path d="M8 11V7a4 4 0 018 0v4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1.5" fill={c} />
        </svg>
      );
    case "SERVICE LIFT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="2" width="16" height="20" rx="2" stroke={c} strokeWidth="1.8" />
          <path d="M9 10l3-4 3 4" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 14l3 4 3-4" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "VISITOR PARKING":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="12" rx="2" stroke={c} strokeWidth="1.8" />
          <circle cx="7" cy="18" r="2" stroke={c} strokeWidth="1.5" />
          <circle cx="17" cy="18" r="2" stroke={c} strokeWidth="1.5" />
          <path d="M2 12h20" stroke={c} strokeWidth="1.3" />
        </svg>
      );
    case "GYMNASIUM":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M6 4v16M18 4v16M6 12h12" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <rect x="2" y="9" width="4" height="6" rx="1" fill={c} opacity="0.3" stroke={c} strokeWidth="1.3" />
          <rect x="18" y="9" width="4" height="6" rx="1" fill={c} opacity="0.3" stroke={c} strokeWidth="1.3" />
        </svg>
      );
    case "RAIN WATER HARVESTING":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12 2 5 10 5 14a7 7 0 0014 0c0-4-7-12-7-12z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 17a3 3 0 006 0" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "AIR CONDITIONED":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="8" rx="2" stroke={c} strokeWidth="1.8" />
          <line x1="6" y1="14" x2="4" y2="20" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="14" x2="12" y2="20" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="14" x2="20" y2="20" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="10" r="1.5" fill={c} />
        </svg>
      );
    case "EARTHQUAKE RESISTANT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3 12l4-4 4 4 4-4 4 4" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 20h14" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 20v-4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "TIER-3 SECURITY SYSTEM":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 2l8 4v6c0 5-4 9-8 10C8 21 4 17 4 12V6l8-4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "LARGE OPEN SPACE":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="7" height="7" rx="1" stroke={c} strokeWidth="1.8" />
          <rect x="14" y="3" width="7" height="7" rx="1" stroke={c} strokeWidth="1.8" />
          <rect x="3" y="14" width="7" height="7" rx="1" stroke={c} strokeWidth="1.8" />
          <rect x="14" y="14" width="7" height="7" rx="1" stroke={c} strokeWidth="1.8" />
        </svg>
      );
    case "GRAND ENTRANCE LOBBY":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3 21h18M5 21V7l7-4 7 4v14" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="9" y="13" width="6" height="8" rx="1" stroke={c} strokeWidth="1.5" />
        </svg>
      );
    case "KID PLAY AREA":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="5" r="2" stroke={c} strokeWidth="1.8" />
          <path d="M12 7v5l-3 4" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 12l3 4" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 11H6M15 11h3" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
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
    case "FIRE FIGHTING EQUIPMENT":
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 2c0 0-4 3-4 7a4 4 0 008 0c0-4-4-7-4-7z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12 9c0 0-2 1.5-2 3.5a2 2 0 004 0C14 10.5 12 9 12 9z" fill={c} />
          <line x1="12" y1="17" x2="12" y2="22" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9" y1="22" x2="15" y2="22" stroke={c} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8" /></svg>;
  }
}

// ─── Component ─────────────────────────────────────────────────────────────────
export default function GodrejMumbaiPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });

  const prevSlide = () => setCurrentSlide((p) => (p - 1 + sliderImages.length) % sliderImages.length);
  const nextSlide = () => setCurrentSlide((p) => (p + 1) % sliderImages.length);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    setForm({ name: "", number: "", email: "", message: "" });
  };

  return (
    <main className="bg-[#f8f5ed] min-h-screen">

      {/* ── Hero ── */}
      <div className="relative w-full overflow-hidden h-[280px] sm:h-[500px] md:h-[750px]">
        <Image
          src="/image copy 60.png"
          alt="Godrej Properties Mumbai"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
        <div className="absolute bottom-8 left-8">
          <span className="bg-[#b5245a] text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
            Mumbai
          </span>
          <h1 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold mt-3 drop-shadow-lg" style={{ fontFamily: "var(--font-playfair)" }}>
            Godrej Properties
          </h1>
        </div>
      </div>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#b5245a] transition-colors font-medium">HOME</Link>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium">PAGES</span>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-gray-800 font-semibold">GODREJ</span>
        </div>
      </div>

      {/* ── Slider + Contact Form ── */}
      <section className="px-4 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Image Slider */}
          <div className="relative rounded-2xl overflow-hidden bg-black" style={{ minHeight: 520 }}>
            <Image
              src={sliderImages[currentSlide]}
              alt={`Godrej Mumbai ${currentSlide + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Magnify */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
              aria-label="Zoom"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" stroke="#333" strokeWidth="2" />
                <path d="M16.5 16.5L21 21" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {/* Prev */}
            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors" aria-label="Previous">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            {/* Next */}
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors" aria-label="Next">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {sliderImages.map((_, i) => (
                <button key={i} onClick={() => setCurrentSlide(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentSlide ? "bg-[#b5245a]" : "bg-white/60"}`} aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightboxOpen(false)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <Image src={sliderImages[currentSlide]} alt="Godrej Mumbai" width={1200} height={800} className="w-full h-auto rounded-xl object-contain" />
            <button onClick={() => setLightboxOpen(false)} className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" stroke="#333" strokeWidth="2.5" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      )}

      {/* ── Description + Amenities ── */}
      <section className="px-4 pb-10 bg-white">
        <div className="max-w-5xl mx-auto border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm">

          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
            Godrej Properties Mumbai — Profile &amp; Overview
          </h2>
          <h3 className="text-xl text-gray-400 mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
            Overview of the locality
          </h3>

          {/* Drop cap paragraph */}
          <div className="text-gray-700 text-base leading-relaxed mb-10 border-b border-gray-100 pb-10">
            <span className="float-left text-7xl font-bold text-[#b5245a] leading-none mr-3 mt-1" style={{ fontFamily: "Georgia, serif" }}>G</span>
            odrej Properties Limited (GPL) is part of the Godrej Group, a venerable Indian conglomerate that dates back to 1897. GPL has been active since 1990 and has built up a reputation for combining design, trust, sustainability, and reasonably premium offerings in real estate across major Indian cities. In Mumbai, GPL has several ongoing and upcoming residential, plotted, and mixed-use projects that aim to offer modern amenities, good connectivity, and appealing design.
          </div>

          {/* Room Amenities */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "var(--font-playfair)" }}>Room Amenities</h2>
            <div className="w-16 h-0.5 bg-[#b5245a]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {amenities.map((a) => (
              <div
                key={a}
                className="flex flex-col items-center justify-center gap-4 py-10 px-4 rounded-2xl border border-gray-200 hover:border-[#b5245a]/30 hover:shadow-md transition-all bg-gray-50 cursor-default"
              >
                <AmenityIcon label={a} />
                <span className="text-[10px] font-bold tracking-widest text-gray-500 text-center leading-tight uppercase">
                  {a}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="px-4 pb-14 bg-white">
        <div className="max-w-5xl mx-auto border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "var(--font-playfair)" }}>Our Location</h2>
            <div className="w-16 h-0.5 bg-[#b5245a]" />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200" style={{ height: 460 }}>
            <iframe
              title="Godrej Properties Mumbai Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.5!2d72.9345!3d19.1136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c82b5e7f9e3b%3A0x6a8a9b8c7d6e5f4a!2sGodrej%20The%20Trees%2C%20Vikhroli%20East%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </main>
  );
}

// ─── Contact Form ──────────────────────────────────────────────────────────────
function ContactForm({
  form,
  onChange,
  onSubmit,
}: {
  form: { name: string; number: string; email: string; message: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="bg-[#1e1e2e] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex gap-1.5 justify-center mb-1">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#b5245a]" />
        ))}
      </div>
      <h3 className="text-white text-xl font-semibold text-center">Fill the form below</h3>
      <div className="w-12 h-px bg-white/20 mx-auto" />
      <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-1">
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all" />
        <input type="tel" name="number" placeholder="Number" value={form.number} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all" />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all" />
        <textarea name="message" placeholder="Message" value={form.message} onChange={onChange} rows={4}
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all resize-none" />
        <button type="submit" className="bg-[#b5245a] text-white font-bold uppercase tracking-widest py-3 rounded-lg hover:bg-[#8f1a46] transition-colors mt-1 text-sm">
          SUBMIT
        </button>
      </form>
    </div>
  );
}
