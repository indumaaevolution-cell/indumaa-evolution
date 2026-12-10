"use client";

import Image from "next/image";
import Link from "next/link";

export default function VisionMissionPage() {
  return (
    <main className="w-full font-sans">

      {/* ── Hero Banner ── */}
      <section className="relative w-full h-[400px] sm:h-[580px] flex items-center justify-center overflow-hidden">
        {/* deep blue gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at 30% 50%, #1a3a6e 0%, #0d1b3e 50%, #0a1628 100%)",
          }}
        />

        {/* circular tech pattern overlay */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
            <circle cx="300" cy="300" r="250" fill="none" stroke="#4a7fc1" strokeWidth="1" />
            <circle cx="300" cy="300" r="200" fill="none" stroke="#4a7fc1" strokeWidth="0.8" />
            <circle cx="300" cy="300" r="150" fill="none" stroke="#4a7fc1" strokeWidth="0.6" />
            <circle cx="300" cy="300" r="100" fill="none" stroke="#4a7fc1" strokeWidth="0.5" />
            <line x1="300" y1="50" x2="300" y2="550" stroke="#4a7fc1" strokeWidth="0.5" />
            <line x1="50" y1="300" x2="550" y2="300" stroke="#4a7fc1" strokeWidth="0.5" />
            <line x1="120" y1="120" x2="480" y2="480" stroke="#4a7fc1" strokeWidth="0.4" />
            <line x1="480" y1="120" x2="120" y2="480" stroke="#4a7fc1" strokeWidth="0.4" />
            {/* small rectangles */}
            {[...Array(8)].map((_, i) => (
              <rect
                key={i}
                x={180 + i * 12}
                y={80}
                width="8"
                height="8"
                fill="none"
                stroke="#4a7fc1"
                strokeWidth="0.8"
              />
            ))}
            {/* right side tech circles */}
            <circle cx="750" cy="300" r="180" fill="none" stroke="#4a7fc1" strokeWidth="0.5" strokeDasharray="4 8" />
            <circle cx="750" cy="300" r="120" fill="none" stroke="#4a7fc1" strokeWidth="0.5" strokeDasharray="4 8" />
          </svg>
        </div>

        <div className="relative z-20 flex flex-col items-center gap-4">
          <h1 className="text-white text-4xl md:text-5xl font-light tracking-wide drop-shadow-lg" style={{ fontFamily: "Georgia, serif" }}>
            Our Mission &amp; Vision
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
          <span className="text-[#b5245a]">Mission &amp; Vision</span>
        </div>
      </div>

      {/* ── Mission & Vision Content ── */}
      <section className="bg-white py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left — Mission + Vision text */}
          <div className="flex flex-col gap-10">
            {/* Who We Are pill */}
            <div>
              <span className="inline-block bg-pink-50 border border-[#b5245a]/20 text-[#b5245a] text-xs font-semibold px-4 py-1.5 rounded-full">
                Who We Are
              </span>
            </div>

            {/* Our Mission */}
            <div className="border-l-4 border-[#b5245a] pl-6">
              <h2 className="text-[#1a1a2e] text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                To simplify and elevate the real estate journey by delivering transparent, reliable, and
                value-driven consulting services. We strive to empower clients with informed decisions
                through expert guidance, strong market knowledge, and ethical practices—ensuring
                long-term trust, satisfaction, and growth in every residential and commercial
                investment.
              </p>
            </div>

            {/* Our Vision */}
            <div className="border-l-4 border-[#b5245a] pl-6">
              <h2 className="text-[#1a1a2e] text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                To be India&apos;s most trusted and admired real estate consulting brand, setting new
                benchmarks in sales excellence, customer satisfaction, and professionalism. We
                envision building lasting relationships while expanding our footprint across key
                markets, driven by innovation, integrity, and a client-first approach.
              </p>
            </div>
          </div>

          {/* Right — Illustration */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* light blue circle background */}
              <div
                className="absolute inset-0 rounded-full scale-90 opacity-20 blur-2xl"
                style={{ background: "radial-gradient(circle, #93c5fd 0%, #bfdbfe 100%)" }}
              />
              {/* Target / mission illustration using SVG */}
              <svg
                viewBox="0 0 500 420"
                className="w-full h-auto relative z-10"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Target circles */}
                <circle cx="280" cy="200" r="160" fill="#dbeafe" opacity="0.5" />
                <circle cx="280" cy="200" r="120" fill="#bfdbfe" opacity="0.6" />
                <circle cx="280" cy="200" r="80" fill="#93c5fd" opacity="0.5" />
                <circle cx="280" cy="200" r="45" fill="#3b82f6" opacity="0.7" />
                <circle cx="280" cy="200" r="20" fill="#ef4444" opacity="0.9" />
                {/* Arrow */}
                <line x1="80" y1="80" x2="265" y2="192" stroke="#1e3a5f" strokeWidth="4" strokeLinecap="round" />
                <polygon points="265,185 275,200 258,202" fill="#1e3a5f" />
                {/* Gear top-left */}
                <circle cx="90" cy="90" r="22" fill="none" stroke="#93c5fd" strokeWidth="3" />
                <circle cx="90" cy="90" r="10" fill="#93c5fd" opacity="0.6" />
                {[0,45,90,135,180,225,270,315].map((angle, i) => (
                  <rect
                    key={i}
                    x="86"
                    y="64"
                    width="8"
                    height="6"
                    rx="1"
                    fill="#93c5fd"
                    transform={`rotate(${angle} 90 90)`}
                  />
                ))}
                {/* Gear top-right smaller */}
                <circle cx="160" cy="60" r="14" fill="none" stroke="#bfdbfe" strokeWidth="2.5" />
                <circle cx="160" cy="60" r="6" fill="#bfdbfe" opacity="0.6" />
                {[0,60,120,180,240,300].map((angle, i) => (
                  <rect
                    key={i}
                    x="157"
                    y="42"
                    width="6"
                    height="5"
                    rx="1"
                    fill="#bfdbfe"
                    transform={`rotate(${angle} 160 60)`}
                  />
                ))}
                {/* Person 1 — left standing */}
                <circle cx="130" cy="295" r="16" fill="#f97316" />
                <rect x="115" y="312" width="30" height="50" rx="6" fill="#f97316" />
                <line x1="115" y1="330" x2="98" y2="355" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
                <line x1="145" y1="330" x2="162" y2="310" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
                {/* Laptop */}
                <rect x="155" y="295" width="55" height="35" rx="4" fill="#1e3a5f" opacity="0.9" />
                <rect x="150" y="328" width="65" height="5" rx="2" fill="#374151" />
                {/* Person 2 — center sitting */}
                <circle cx="245" cy="295" r="16" fill="#f97316" />
                <rect x="230" y="312" width="30" height="45" rx="6" fill="#f97316" />
                <line x1="230" y1="335" x2="215" y2="355" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
                <line x1="258" y1="335" x2="275" y2="355" stroke="#f97316" strokeWidth="6" strokeLinecap="round" />
                {/* Person 3 — right standing */}
                <circle cx="370" cy="285" r="16" fill="#6366f1" />
                <rect x="355" y="302" width="30" height="50" rx="6" fill="#6366f1" />
                <line x1="355" y1="320" x2="338" y2="300" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" />
                <line x1="385" y1="320" x2="400" y2="295" stroke="#6366f1" strokeWidth="6" strokeLinecap="round" />
                {/* Table */}
                <rect x="140" y="338" width="200" height="8" rx="4" fill="#d1d5db" />
                <line x1="160" y1="346" x2="160" y2="380" stroke="#d1d5db" strokeWidth="5" strokeLinecap="round" />
                <line x1="320" y1="346" x2="320" y2="380" stroke="#d1d5db" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom Diamond Divider ── */}
      <div className="bg-[#1a1a2e] py-4 flex justify-center">
        <span
          className="w-3 h-3 bg-[#b5245a] inline-block"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
      </div>

    </main>
  );
}
