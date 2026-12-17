"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Sub-projects ──────────────────────────────────────────────────────────────
const subProjects = [
  {
    name: "Shahrukhz By Danube",
    image: "/image copy 23.png",
    location: "Sheikh Zayed Road, Dubai",
    price: "AED 1.9 Million",
    propertyTypes: "EXECUTIVE, PREMIUM, PRESTIGE, Standard 3 BHK flats",
  },
  {
    name: "Aspirz By Danube",
    image: "/image copy 24.png",
    location: "Sports City, Dubai",
    price: "AED 850,000",
    propertyTypes: "STUDIO, 1 BEDROOM, 2 BEDROOM, 3 BEDROOM, Office",
  },
  {
    name: "Breez By Danube",
    image: "/image copy 25.png",
    location: "Dubai Maritime City, Dubai",
    price: "AED 1.4 Million",
    propertyTypes: "STUDIO, 1 BEDROOM, 2 BEDROOM, 3 BEDROOM, 4 BEDROOM, BREEZ VILLA",
  },
];

// ─── Gallery images ────────────────────────────────────────────────────────────
const galleryImages = [
  { src: "/image copy 4.png",  alt: "Dubai Studio 1" },
  { src: "/image copy 5.png",  alt: "Dubai Studio 2" },
  { src: "/image copy 6.png",  alt: "Dubai Studio 3" },
  { src: "/image copy 7.png",  alt: "Dubai Studio 4" },
  { src: "/image copy 8.png",  alt: "Dubai Studio 5" },
  { src: "/image copy 9.png",  alt: "Dubai Studio 6" },
  { src: "/image copy 10.png", alt: "Dubai Studio 7" },
  { src: "/image copy 11.png", alt: "Dubai Studio 8" },
];

// ─── Contact Form ───────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });
  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <div className="bg-[#1e1b2e] rounded-2xl p-7 flex flex-col gap-4 shadow-xl w-full max-w-md mx-auto">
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

// ─── Chevron ────────────────────────────────────────────────────────────────────
function Chevron() {
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
      <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Icons ──────────────────────────────────────────────────────────────────────
function LocationIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#8b1a4a" />
      <circle cx="12" cy="9" r="2.5" fill="white" />
    </svg>
  );
}
function PriceIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
      <rect x="2" y="6" width="20" height="12" rx="2" fill="#8b1a4a" />
      <rect x="5" y="9" width="2" height="6" fill="white" />
      <rect x="8" y="9" width="2" height="6" fill="white" />
      <rect x="11" y="9" width="2" height="6" fill="white" />
      <rect x="14" y="9" width="2" height="6" fill="white" />
      <rect x="17" y="9" width="2" height="6" fill="white" />
    </svg>
  );
}
function HomeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" fill="#8b1a4a" />
      <path d="M9 21V12h6v9" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────
export default function DanubePage() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <main className="bg-white min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-64 sm:h-96 md:h-[580px]">
        <Image
          src="/image copy 23.png"
          alt="Danube – Dubai"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">HOME</Link>
          <Chevron />
          <span className="font-medium uppercase tracking-wide">PAGES</span>
          <Chevron />
          <span className="text-gray-800 font-semibold uppercase tracking-wide">DANUBE</span>
        </div>
      </div>

      {/* ══ 2. SUB-PROJECT CARDS ═════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {subProjects.map((p) => (
            <div
              key={p.name}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col"
            >
              {/* Image with maroon border frame */}
              <div className="p-2.5 bg-[#6b1535] rounded-t-xl">
                <div className="relative overflow-hidden rounded-md" style={{ height: 210 }}>
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="text-xl font-semibold text-gray-800">{p.name}</h3>

                {/* Location */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <LocationIcon />
                    <span className="text-gray-600 text-sm">
                      <span className="font-medium text-gray-700">Location: </span>{p.location}
                    </span>
                  </div>
                  <div className="border-b border-gray-200" />
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <PriceIcon />
                    <span className="text-gray-600 text-sm">
                      <span className="font-medium text-gray-700">Price: </span>{p.price}
                    </span>
                  </div>
                  <div className="border-b border-gray-200" />
                </div>

                {/* Property Type */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <HomeIcon />
                    <div>
                      <span className="font-medium text-gray-700 text-sm">Property Type:</span>
                      <div className="mt-1.5">
                        <span className="inline-block border border-gray-400 text-gray-700 text-xs px-2 py-0.5 rounded leading-snug">
                          {p.propertyTypes}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="border-b border-gray-200" />
                </div>

                {/* Button */}
                <div className="mt-auto pt-2">
                  <button className="inline-flex items-center gap-2 bg-[#6b1535] text-white text-xs font-bold uppercase tracking-widest px-5 py-3 rounded hover:bg-[#8b1a4a] transition-colors">
                    VIEW DETAILS
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ 3. DUBAI STUDIO GALLERY ══════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Dubai Studio Gallery</h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
              Explore our Dubai studio showcasing modern interior concepts, luxury finishes, and thoughtfully
              designed spaces crafted with precision and style.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {galleryImages.map((img) => (
              <button
                key={img.src}
                onClick={() => setLightbox(img.src)}
                className="relative overflow-hidden rounded-2xl group cursor-pointer"
                style={{ height: 180 }}
                aria-label={img.alt}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#8b1a4a]/0 group-hover:bg-[#8b1a4a]/20 transition-colors duration-300 rounded-2xl" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 4. CONNECT WITH US ═══════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Connect With Us</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Interested in Danube properties in Dubai? Fill in your details and our expert will get back to you shortly.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* ══ Lightbox ═════════════════════════════════════════════════════════════ */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox}
              alt="Gallery preview"
              width={1200}
              height={800}
              className="object-contain w-full h-full"
              style={{ maxHeight: "85vh" }}
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition"
              aria-label="Close"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      )}

    </main>
  );
}
