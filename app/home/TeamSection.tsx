"use client";

import { useState } from "react";
import Image from "next/image";

const team = [
  {
    name: "Yuvraj Singh",
    role: "Director",
    img: "/IMG_9999.PNG",
  },
  {
    name: "MANOJ CHAUDHHARY",
    role: "Director Sales",
    img: "/manoj sir.png",
  },
  {
    name: "Anshika Pandey",
    role: "HR Head",
    img: "/anshika.jpeg",
  },
  {
    name: "Ashish Rathi",
    role: "General Manager",
    img: "/image copy 87.png",
  },
  // {
  //   name: "Brajesh",
  //   role: "",
  //   img: "/brijesh.jpeg",
  // },
  {
    name: "Angad Tuli",
    role: "Sales Manager",
    img: "/angad.png",
  },
  {
    name: "Shivansh Sharma",
    role: "Sales Manager",
    img: "/image copy 88.png",
  },
  // {
  //   name: "Rajat Srivastava",
  //   role: "Sales Manager",
  //   img: "/Rajatt.png",
  // },
  // {
  //   name: "Shivansh Sharma",
  //   role: "Sales Manager",
  //   img: "/image copy 88.png",
  // },
  {
    name: "Shreya Chaurasia",
    role: "Client Relation Manager",
    img: "/shareya.png",
  },
  {
    name: "Babita Rajput",
    role: "Portfolio Manager",
    img: "/image copy 91.png",
  },
   {
    name: "Brajesh",
    role: "VP–Sales",
    img: "/brijesh.jpeg",
  },
];

const VISIBLE_DESKTOP = 4;
const TOTAL_TEAM = team.length;

export default function TeamSection() {
  const [start, setStart] = useState(0);

  const totalDotsDesktop = TOTAL_TEAM - VISIBLE_DESKTOP + 1;

  // Circular controls — both desktop and mobile share same start
  const prevDesktop = () => setStart((s) => (s - 1 + totalDotsDesktop) % totalDotsDesktop);
  const nextDesktop = () => setStart((s) => (s + 1) % totalDotsDesktop);

  const prevMobile = () => setStart((s) => (s - 1 + TOTAL_TEAM) % TOTAL_TEAM);
  const nextMobile = () => setStart((s) => (s + 1) % TOTAL_TEAM);

  const visibleDesktop = team.slice(start, start + VISIBLE_DESKTOP);

  return (
    <section className="w-full bg-white py-0 overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full" style={{ minHeight: "380px" }}>

        {/* Left panel — dark with text */}
        <div
          className="bg-[#1a1a2e] flex flex-col justify-center px-8 py-10 relative shrink-0 lg:w-64 w-full"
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
              aria-label="Previous"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] transition-colors z-10"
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
              aria-label="Next"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] transition-colors z-10"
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
              aria-label="Previous team members"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] transition-colors z-10 mx-2"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex gap-3 flex-1 overflow-hidden">
              {visibleDesktop.map((member, i) => (
                <div
                  key={`${member.name}-${start + i}`}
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
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded text-center shadow-sm whitespace-nowrap">
                    <p className="text-[#b5245a] text-xs font-semibold">{member.name}</p>
                    <p className="text-gray-600 text-xs">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={nextDesktop}
              aria-label="Next team members"
              className="shrink-0 w-9 h-9 rounded-full bg-[#b5245a] flex items-center justify-center text-white hover:bg-[#8f1a46] transition-colors z-10 mx-2"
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
