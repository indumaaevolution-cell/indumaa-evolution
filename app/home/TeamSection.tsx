"use client";

import { useState } from "react";
import Image from "next/image";

const team = [
  {
    name: "Shubhendra Singh",
    role: "Director-Sales",
    img: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80",
  },
  {
    name: "Awadesh Kumar",
    role: "VP-Sales",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Priya Sharma",
    role: "Head-Marketing",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "Rahul Verma",
    role: "Sales Manager",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    name: "Neha Gupta",
    role: "Client Relations",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "Amit Khanna",
    role: "Property Advisor",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
];

const VISIBLE_DESKTOP = 4;
const VISIBLE_MOBILE = 1;

export default function TeamSection() {
  const [start, setStart] = useState(0);

  // Desktop controls
  const prevDesktop = () => setStart((s) => Math.max(0, s - 1));
  const nextDesktop = () => setStart((s) => Math.min(team.length - VISIBLE_DESKTOP, s + 1));

  // Mobile controls
  const prevMobile = () => setStart((s) => Math.max(0, s - 1));
  const nextMobile = () => setStart((s) => Math.min(team.length - 1, s + 1));

  const visibleDesktop = team.slice(start, start + VISIBLE_DESKTOP);
  const totalDotsDesktop = team.length - VISIBLE_DESKTOP + 1;

  return (
    <section className="w-full bg-white py-0 overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full" style={{ minHeight: "380px" }}>

        {/* Left panel — dark with text */}
        <div
          className="bg-[#1a1a2e] flex flex-col justify-center px-8 py-10 relative shrink-0 lg:w-64"
        >
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 240'%3E%3Cpath d='M100 10 C60 20, 30 60, 40 100 C50 140, 20 160, 30 190 C50 220, 90 230, 100 230 C110 230, 150 220, 170 190 C180 160, 150 140, 160 100 C170 60, 140 20, 100 10Z' fill='%23ffffff' opacity='0.3'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "80%",
            }}
          />
          <p className="text-[#b5245a] text-xs italic font-semibold tracking-wider mb-4 relative z-10">
            Our Team
          </p>
          <h2 className="text-white text-2xl sm:text-3xl font-semibold leading-tight relative z-10">
            Dedicated experts shaping success.
          </h2>
          <div className="flex items-center gap-2 mt-8 relative z-10">
            <span className="w-2 h-2 rounded-full bg-gray-500 inline-block" />
            <span className="w-3 h-3 inline-block bg-[#b5245a]" style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 bg-white flex items-center relative px-2 py-6">

          {/* ── Mobile: 1 card at a time ── */}
          <div className="flex lg:hidden items-center gap-2 w-full">
            <button
              onClick={prevMobile}
              disabled={start === 0}
              aria-label="Previous"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] disabled:opacity-30 transition-colors z-10"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex-1 relative rounded-2xl overflow-hidden" style={{ height: "320px" }}>
              <Image
                src={team[start].img}
                alt={team[start].name}
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
                sizes="100vw"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded text-center shadow-sm whitespace-nowrap">
                <p className="text-[#b5245a] text-xs font-semibold">{team[start].name}</p>
                <p className="text-gray-600 text-xs">{team[start].role}</p>
              </div>
            </div>

            <button
              onClick={nextMobile}
              disabled={start >= team.length - 1}
              aria-label="Next"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] disabled:opacity-30 transition-colors z-10"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* ── Desktop: 4 cards ── */}
          <div className="hidden lg:flex items-center gap-2 w-full">
            <button
              onClick={prevDesktop}
              disabled={start === 0}
              aria-label="Previous team members"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] disabled:opacity-30 transition-colors z-10 mx-2"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex gap-3 flex-1 overflow-hidden">
              {visibleDesktop.map((member, i) => (
                <div
                  key={member.name}
                  className="flex-1 min-w-0 relative rounded-2xl overflow-hidden"
                  style={{ minHeight: "320px", background: "#f4c2b0" }}
                >
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                    sizes="25vw"
                  />
                  {i < 2 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded text-center shadow-sm whitespace-nowrap">
                      <p className="text-[#b5245a] text-xs font-semibold">{member.name}</p>
                      <p className="text-gray-600 text-xs">{member.role}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={nextDesktop}
              disabled={start >= team.length - VISIBLE_DESKTOP}
              aria-label="Next team members"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] disabled:opacity-30 transition-colors z-10 mx-2"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom dot indicators */}
      <div className="bg-[#1a1a2e] flex justify-center gap-2 py-4">
        {/* Mobile dots — one per card */}
        <div className="flex lg:hidden gap-2">
          {team.map((_, i) => (
            <button
              key={i}
              onClick={() => setStart(i)}
              aria-label={`Go to member ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === start ? "w-3 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-500 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
        {/* Desktop dots */}
        <div className="hidden lg:flex gap-2">
          {Array.from({ length: totalDotsDesktop }).map((_, i) => (
            <button
              key={i}
              onClick={() => setStart(i)}
              aria-label={`Go to group ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === start ? "w-3 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-500 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
