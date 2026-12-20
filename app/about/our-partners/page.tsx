"use client";

import Image from "next/image";
import Link from "next/link";

const partners = [
  { id: 1,  src: "/cl1.jpg",  alt: "Prestige" },
  { id: 2,  src: "/cl2.jpg",  alt: "DLF" },
  { id: 3,  src: "/cl3.jpg",  alt: "BPTP" },
  { id: 4,  src: "/cl4.jpg",  alt: "M3M" },
  { id: 5,  src: "/cl5.jpg",  alt: "Shapoorji Pallonji" },
  { id: 6,  src: "/cl6.jpg",  alt: "ACE" },
  { id: 7,  src: "/cl7.jpg",  alt: "CRC Building Values" },
  { id: 8,  src: "/cl8.jpg",  alt: "Golden I" },
  { id: 9,  src: "/cl9.jpg",  alt: "Group 108" },
  { id: 10, src: "/cl10.jpg", alt: "NX One" },
  { id: 11, src: "/cl12.jpg", alt: "Apex Park Square" },
  { id: 12, src: "/cl14.jpg", alt: "Godrej Properties" },
  { id: 13, src: "/cl15.jpg", alt: "Elan" },
  { id: 14, src: "/cl16.jpg", alt: "Danube Group" },
  { id: 15, src: "/cl17.jpg", alt: "Palm Olympia" },
  { id: 16, src: "/cl18.jpg", alt: "Partner 16" },
  { id: 17, src: "/cl19.jpg", alt: "Partner 17" },
  { id: 18, src: "/cl20.jpg", alt: "Partner 18" },
  { id: 19, src: "/cl21.jpg", alt: "Partner 19" },
  { id: 20, src: "/cl22.jpg", alt: "Partner 20" },
];

export default function OurPartnersPage() {
  return (
    <main className="w-full font-sans">

      {/* ── Hero Banner ── */}
      <section className="relative w-full h-[400px] sm:h-[580px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <Image
          src="/image copy 78.png"
          alt="Our Partners"
          fill
          className="object-cover object-center"
          priority
        />
        {/* bokeh light dots overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {[
            { cx: "15%", cy: "40%", r: 60, op: 0.12 },
            { cx: "25%", cy: "65%", r: 40, op: 0.1 },
            { cx: "70%", cy: "30%", r: 80, op: 0.1 },
            { cx: "80%", cy: "60%", r: 50, op: 0.12 },
            { cx: "50%", cy: "20%", r: 35, op: 0.08 },
            { cx: "90%", cy: "80%", r: 45, op: 0.09 },
          ].map((dot, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: dot.cx,
                top: dot.cy,
                width: dot.r * 2,
                height: dot.r * 2,
                transform: "translate(-50%, -50%)",
                background: `radial-gradient(circle, rgba(255,180,100,${dot.op}) 0%, transparent 70%)`,
              }}
            />
          ))}
        </div>

        <div className="relative z-20 flex flex-col items-center gap-4">
          <h1
            className="text-white text-4xl md:text-5xl font-light tracking-wide drop-shadow-lg"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Our Partners
          </h1>
          <div className="w-16 h-px bg-white/40" />
          {/* scroll indicator */}
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2 mt-3">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-3 px-6 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-xs text-gray-500 uppercase tracking-wider font-semibold">
          <Link href="/" className="hover:text-[#b5245a] transition-colors">Home</Link>
          <svg width="12" height="12" fill="none" stroke="#b5245a" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-gray-400">Pages</span>
          <svg width="12" height="12" fill="none" stroke="#b5245a" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-[#b5245a]">Our Partners</span>
        </div>
      </div>

      {/* ── Trusted By Section ── */}
      <section className="bg-[#f8f5ed] py-16 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-12">
            <h2
              className="text-[#b5245a] text-4xl md:text-5xl font-bold mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Trusted by
            </h2>
            <p className="text-gray-500 text-sm tracking-wide">
              We work with amazing companies
            </p>
          </div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-white rounded-xl flex items-center justify-center p-4 h-24 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={140}
                  height={70}
                  className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Bottom divider ── */}
      <div className="bg-[#f8f5ed] py-4 flex justify-center">
        <span
          className="w-3 h-3 bg-[#b5245a] inline-block"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
      </div>

    </main>
  );
}
