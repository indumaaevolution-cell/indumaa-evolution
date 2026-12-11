"use client";

import Link from "next/link";
import Image from "next/image";

// ─── Sub-projects ──────────────────────────────────────────────────────────────
const subProjects = [
  {
    name: "Sobha SkyParks",
    image: "/image copy 26.png",
    location: "Dubai Maritime City, Dubai",
    price: "INR 1.2 Mn Onwards",
    type: "Residential",
    propertyTypes: ["2 BHK flats", "3 BHK flats"],
    highlight: false,
  },
  {
    name: "Sobha AquaCrest",
    image: "/image copy 27.png",
    location: "8th Floor Conrad Sales Office Tower, behind Conrad Hotel, Sheikh Zayed Road, Dubai, UAE",
    price: "On Request",
    type: "Commercial",
    propertyTypes: ["3 BHK flats", "4 BHK flatsS"],
    highlight: true,
  },
  {
    name: "Sobha Central Sobha Central",
    image: "/image copy 28.png",
    location: "8th Floor Conrad Sales Office Tower, behind Conrad Hotel, Sheikh Zayed Road, Dubai, UAE",
    price: "On Request",
    type: "Commercial",
    propertyTypes: ["3 BHK flats", "4 BHK flatsS"],
    highlight: false,
  },
];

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
export default function SobhaGroupPage() {
  return (
    <main className="bg-white min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-48 sm:h-72 md:h-[420px]">
        <Image
          src="/image copy 27.png"
          alt="Sobha Group – Dubai"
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
          <span className="text-gray-800 font-semibold uppercase tracking-wide">SOBHA GROUP</span>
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
                <h3 className={`text-xl font-semibold ${p.highlight ? "text-[#8b1a4a]" : "text-gray-800"}`}>
                  {p.name}
                </h3>

                {/* Location */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <LocationIcon />
                    <span className="text-gray-600 text-sm">
                      <span className="font-medium text-gray-700">Location: </span>
                      {p.location}
                    </span>
                  </div>
                  <div className="border-b border-[#8b1a4a]/30" />
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <PriceIcon />
                    <span className="text-gray-600 text-sm">
                      <span className="font-medium text-gray-700">Price: </span>{p.price}
                    </span>
                  </div>
                  <div className="border-b border-[#8b1a4a]/30" />
                </div>

                {/* Type */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <HomeIcon />
                    <span className="text-gray-600 text-sm">
                      <span className="font-medium text-gray-700">Type: </span>
                      <span className="inline-block border border-gray-400 text-gray-700 text-xs px-2 py-0.5 rounded ml-1">
                        {p.type}
                      </span>
                    </span>
                  </div>
                  <div className="border-b border-[#8b1a4a]/30" />
                </div>

                {/* Property Type */}
                <div>
                  <div className="flex items-start gap-2 mb-2">
                    <HomeIcon />
                    <div>
                      <span className="font-medium text-gray-700 text-sm">Property Type: </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {p.propertyTypes.map((pt) => (
                          <span
                            key={pt}
                            className="inline-block border border-gray-400 text-gray-700 text-xs px-2 py-0.5 rounded"
                          >
                            {pt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="border-b border-[#8b1a4a]/30" />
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

    </main>
  );
}
