"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    name: "ONE FNG Group 108",
    location: "Sector 108, Noida, Uttar Pradesh",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    dark: false,
  },
  {
    id: 2,
    name: null,
    location: "JP9C+7WM, Almora - Barechhina Rd, Sirar, Petshal, Uttarakhand 263601",
    img: null,
    dark: true,
  },
  {
    id: 3,
    name: "Arcadia Vista",
    location: "Delhi NCR",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    dark: false,
  },
  {
    id: 4,
    name: "Palm Heights",
    location: "Dubai, UAE",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    dark: false,
  },
  {
    id: 5,
    name: "Skyline Residency",
    location: "Noida Extension, UP",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    dark: false,
  },
];

const VISIBLE_DESKTOP = 3;

export default function ProjectsSection() {
  const [start, setStart] = useState(0);

  const totalDotsDesktop = projects.length - VISIBLE_DESKTOP + 1;
  const visibleDesktop = projects.slice(start, start + VISIBLE_DESKTOP);

  const prevMobile = () => setStart((s) => Math.max(0, s - 1));
  const nextMobile = () => setStart((s) => Math.min(projects.length - 1, s + 1));

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative watermark */}
      <div
        className="absolute top-0 right-0 w-56 h-56 opacity-[0.06] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, #1a1a2e 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-10">
        <div className="w-8 h-0.5 bg-[#b5245a] mx-auto mb-4" />
        <div className="inline-flex items-center gap-2 bg-[#b5245a]/10 border border-[#b5245a]/30 rounded-full px-5 py-1.5 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b5245a] inline-block" />
          <span className="text-[#b5245a] text-sm font-semibold tracking-widest uppercase" style={{ fontFamily: "var(--font-lexend)" }}>
            Our Projects
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#b5245a] inline-block" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 max-w-2xl mx-auto leading-snug">
          We build{" "}
          <span className="text-[#b5245a]">reliable, sustainable</span>{" "}
          projects that exceed{" "}
          <span className="relative inline-block">
            <span className="relative z-10">expectations</span>
            <span className="absolute bottom-0 left-0 w-full h-[6px] bg-[#b5245a]/20 -z-0 rounded" />
          </span>{" "}
          and inspire{" "}
          <span className="italic text-[#b5245a]">trust.</span>
        </h2>
      </div>

      {/* ── Mobile: 1 card at a time ── */}
      <div className="flex md:hidden items-center gap-3 max-w-sm mx-auto">
        <button
          onClick={prevMobile}
          disabled={start === 0}
          aria-label="Previous"
          className="shrink-0 w-9 h-9 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-[#b5245a] disabled:opacity-25 transition-colors"
        >
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex-1 relative rounded-2xl overflow-hidden" style={{ height: "280px" }}>
          {projects[start].img ? (
            <>
              <Image
                src={projects[start].img!}
                alt={projects[start].name ?? "Project"}
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-semibold text-lg drop-shadow">{projects[start].name}</p>
              </div>
            </>
          ) : (
            <div className="absolute inset-0 bg-[#1a1a2e] flex flex-col items-center justify-center gap-4 px-6 text-center">
              <svg width="48" height="48" fill="none" stroke="#b5245a" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p className="text-gray-300 text-sm leading-relaxed">{projects[start].location}</p>
            </div>
          )}
          <div className="absolute inset-0 rounded-2xl ring-0 ring-[#b5245a] pointer-events-none" />
        </div>

        <button
          onClick={nextMobile}
          disabled={start >= projects.length - 1}
          aria-label="Next"
          className="shrink-0 w-9 h-9 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-[#b5245a] disabled:opacity-25 transition-colors"
        >
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* ── Desktop: 3 cards ── */}
      <div className="hidden md:flex gap-5 max-w-7xl mx-auto">
        {visibleDesktop.map((project) => (
          <div
            key={project.id}
            className="flex-1 min-w-0 relative rounded-2xl overflow-hidden cursor-pointer group"
            style={{ height: "280px" }}
          >
            {project.img ? (
              <>
                <Image
                  src={project.img}
                  alt={project.name ?? "Project"}
                  fill
                  style={{ objectFit: "cover", objectPosition: "center" }}
                  sizes="33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-white font-semibold text-lg drop-shadow">{project.name}</p>
                </div>
              </>
            ) : (
              <div className="absolute inset-0 bg-[#1a1a2e] flex flex-col items-center justify-center gap-4 px-6 text-center">
                <svg width="48" height="48" fill="none" stroke="#b5245a" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-gray-300 text-sm leading-relaxed">{project.location}</p>
              </div>
            )}
            <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 group-hover:ring-[#b5245a] transition-all duration-200 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {/* Mobile dots */}
        <div className="flex md:hidden gap-2">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setStart(i)}
              aria-label={`Project ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === start ? "w-3 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
        {/* Desktop dots */}
        <div className="hidden md:flex gap-2">
          {Array.from({ length: totalDotsDesktop }).map((_, i) => (
            <button
              key={i}
              onClick={() => setStart(i)}
              aria-label={`Project group ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === start ? "w-3 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
