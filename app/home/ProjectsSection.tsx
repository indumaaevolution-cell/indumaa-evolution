"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    name: "ONE FNG Group 108",
    location: "Plot No.1, Sector 142, Noida, Uttar Pradesh 201305",
    tag: "Commercial",
    img: "/image copy 42.png",
    href: "/projects/noida/commercial",
  },
  {
    id: 2,
    name: "Arcadia Vista",
    location: "Greater Noida West, UP",
    tag: "Own Project",
    img: "/image copy 92.png",
    href: "/projects/own/arcadia-vista",
  },
  {
    id: 3,
    name: "Danube Group Dubai",
    location: "Dubai, UAE",
    tag: "Global",
    img: "/image copy 83.png",
    href: "/projects/dubai",
  },
  {
    id: 4,
    name: "M3M",
    location: "C-72C-4R Gurugram, Haryana",
    tag: "Residential",
    img: "/image copy 113.png",
    href: "/projects/noida/residential",
  },
  {
    id: 5,
    name: "MVF Plots",
    location: "Bagpur Solra, District - Palwal, Haryana",
    tag: "Own Project",
    img: "/mvf2.jpeg",
    href: "/projects/own/mvf",
  },
];

const VISIBLE_DESKTOP = 3;
const TOTAL = projects.length;

export default function ProjectsSection() {
  const [start, setStart] = useState(0);

  const totalDotsDesktop = TOTAL - VISIBLE_DESKTOP + 1;

  // Circular: past the end → wrap to start, before start → wrap to end
  const nextDesktop = () => setStart((s) => (s + 1) % totalDotsDesktop);
  const prevDesktop = () => setStart((s) => (s - 1 + totalDotsDesktop) % totalDotsDesktop);

  const visibleDesktop = projects.slice(start, start + VISIBLE_DESKTOP);

  return (
    <section className="w-full bg-white py-20 px-4 sm:px-6 relative overflow-hidden">

      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <div className="w-8 h-0.5 bg-[#b5245a] mx-auto mb-4" />
        <div className="inline-flex items-center gap-2 bg-[#b5245a]/10 border border-[#b5245a]/30 rounded-full px-5 py-1.5 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b5245a] inline-block" />
          <span className="text-[#b5245a] text-sm font-semibold tracking-widest uppercase">
            Our Projects
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#b5245a] inline-block" />
        </div>
        <h2
          className="text-2xl md:text-4xl font-bold text-gray-900 max-w-2xl mx-auto leading-snug"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          We build{" "}
          <span className="text-[#b5245a]">reliable, sustainable</span>{" "}
          projects that exceed expectations and inspire{" "}
          <span className="italic text-[#b5245a]">trust.</span>
        </h2>
      </div>

      {/* ── Desktop: 3 cards ── */}
      <div className="hidden md:flex items-center gap-4 max-w-7xl mx-auto">

        {/* Left Arrow */}
        <button
          onClick={prevDesktop}
          aria-label="Previous projects"
          className="shrink-0 w-11 h-11 rounded-full bg-[#b5245a] text-white flex items-center justify-center hover:bg-[#8f1a46] transition-colors shadow-md"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex gap-6 flex-1">
        {visibleDesktop.map((project, i) => (
          <Link
            key={project.id}
            href={project.href}
            className="flex-1 min-w-0 relative rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            style={{ height: "340px" }}
          >
            <Image
              src={project.img}
              alt={project.name}
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              sizes="33vw"
              className="group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            {/* Tag */}
            <div className="absolute top-4 left-4">
              <span className="bg-[#b5245a] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                {project.tag}
              </span>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-white font-bold text-lg leading-tight mb-1"
                style={{ fontFamily: "var(--font-playfair)" }}>
                {project.name}
              </p>
              <div className="flex items-center gap-1.5">
                <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-white/80 text-xs">{project.location}</p>
              </div>
              {/* Hover arrow */}
              <div className="mt-3 flex items-center gap-1 text-[#b5245a] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-bold tracking-wider uppercase">View Project</span>
                <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Hover border glow */}
            <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 group-hover:ring-[#b5245a] transition-all duration-300 pointer-events-none" />
          </Link>
        ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextDesktop}
          aria-label="Next projects"
          className="shrink-0 w-11 h-11 rounded-full bg-[#b5245a] text-white flex items-center justify-center hover:bg-[#8f1a46] transition-colors shadow-md"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* ── Mobile: 1 card at a time ── */}
      <div className="flex md:hidden items-center gap-3 max-w-sm mx-auto">
        <button
          onClick={() => setStart((s) => (s - 1 + TOTAL) % TOTAL)}
          aria-label="Previous"
          className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] text-white flex items-center justify-center hover:bg-[#8f1a46] transition-colors"
        >
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <Link href={projects[start].href} className="flex-1 relative rounded-2xl overflow-hidden shadow-md" style={{ height: "280px" }}>
          <Image
            src={projects[start].img}
            alt={projects[start].name}
            fill
            style={{ objectFit: "cover" }}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="bg-[#b5245a] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
              {projects[start].tag}
            </span>
          </div>
          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-white font-bold text-lg">{projects[start].name}</p>
            <p className="text-white/70 text-xs mt-1">{projects[start].location}</p>
          </div>
        </Link>

        <button
          onClick={() => setStart((s) => (s + 1) % TOTAL)}
          aria-label="Next"
          className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] text-white flex items-center justify-center hover:bg-[#8f1a46] transition-colors"
        >
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8">
        <div className="flex md:hidden gap-2">
          {projects.map((_, i) => (
            <button key={i} onClick={() => setStart(i)} aria-label={`Project ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${i === start ? "w-5 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"}`}
            />
          ))}
        </div>
        <div className="hidden md:flex gap-2">
          {Array.from({ length: totalDotsDesktop }).map((_, i) => (
            <button key={i} onClick={() => setStart(i)} aria-label={`Project group ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${i === start ? "w-5 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"}`}
            />
          ))}
        </div>
      </div>

      {/* View All Projects link */}
      <div className="text-center mt-10">
        <Link href="/projects"
          className="inline-flex items-center gap-2 border border-[#b5245a] text-[#b5245a] font-bold text-sm px-8 py-3 rounded-lg hover:bg-[#b5245a] hover:text-white transition-colors tracking-widest uppercase">
          View All Projects
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

    </section>
  );
}
