"use client";

import Link from "next/link";
import Image from "next/image";

const subProjects = [
  {
    name: "Sobha SkyParks",
    image: "/image copy 26.png",
    location: "Dubai Maritime City, Dubai",
    price: "INR 1.2 Mn Onwards",
    type: "Residential",
    propertyTypes: ["2 BHK Flats", "3 BHK Flats"],
  },
  {
    name: "Sobha AquaCrest",
    image: "/image copy 27.png",
    location: "8th Floor Conrad Sales Office Tower, Sheikh Zayed Road, Dubai, UAE",
    price: "On Request",
    type: "Commercial",
    propertyTypes: ["3 BHK Flats", "4 BHK Flats"],
  },
  {
    name: "Sobha Central",
    image: "/image copy 28.png",
    location: "8th Floor Conrad Sales Office Tower, Sheikh Zayed Road, Dubai, UAE",
    price: "On Request",
    type: "Commercial",
    propertyTypes: ["3 BHK Flats", "4 BHK Flats"],
  },
];

function Chevron() {
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
      <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SobhaGroupPage() {
  return (
    <main className="bg-[#f8f5ed] min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-[500px] sm:h-[600px] md:h-[750px]">
        <Image
          src="/image copy 27.png"
          alt="Sobha Group – Dubai"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">HOME</Link>
          <Chevron />
          <span className="font-medium uppercase tracking-wide">PAGES</span>
          <Chevron />
          <span className="text-gray-800 font-semibold uppercase tracking-wide">SOBHA GROUP</span>
        </div>
      </div>

      {/* ══ 2. SECTION HEADER ════════════════════════════════════════════════════ */}
      <section className="pt-14 pb-4 px-6 text-center">
        <div className="inline-flex items-center gap-3 mb-3">
          <div className="w-8 h-px bg-[#8b1a4a]" />
          <p className="text-[#8b1a4a] text-xs font-bold tracking-widest uppercase">Dubai · UAE</p>
          <div className="w-8 h-px bg-[#8b1a4a]" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
          Sobha Group Projects
        </h2>
      </section>

      {/* ══ 3. PROJECT CARDS ═════════════════════════════════════════════════════ */}
      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-7">
          {subProjects.map((p) => (
            <div
              key={p.name}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: 220 }}>
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Tag */}
                <span className="absolute top-3 left-3 bg-[#8b1a4a] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                  {p.type}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4 flex-1">

                <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                <div className="w-8 h-0.5 bg-[#8b1a4a]" />

                {/* Location */}
                <div className="flex items-start gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#8b1a4a" className="shrink-0 mt-0.5">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" fill="white" />
                  </svg>
                  <span className="text-gray-500 text-sm leading-relaxed">{p.location}</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
                    <circle cx="12" cy="12" r="9" stroke="#8b1a4a" strokeWidth="1.8" />
                    <path d="M9 10h4a2 2 0 010 4H9v-4zM9 14h5" stroke="#8b1a4a" strokeWidth="1.6" strokeLinecap="round" />
                    <line x1="12" y1="8" x2="12" y2="16" stroke="#8b1a4a" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  <span className="text-gray-700 text-sm font-semibold">{p.price}</span>
                </div>

                {/* Property Types */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.propertyTypes.map((pt) => (
                    <span
                      key={pt}
                      className="border border-[#8b1a4a]/40 text-[#8b1a4a] text-xs font-semibold px-3 py-1 rounded-full"
                    >
                      {pt}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <button className="mt-2 w-full flex items-center justify-center gap-2 bg-[#8b1a4a] text-white text-xs font-bold uppercase tracking-widest py-3 rounded-xl hover:bg-[#6b1535] transition-colors">
                  View Details
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
