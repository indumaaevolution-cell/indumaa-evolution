"use client";

import { useState } from "react";
import Image from "next/image";

const awards = [
  {
    id: 1,
    src: "/cert1.jpg",
    alt: "Certificate of Recognition - Startup India",
    label: "Certificate of Recognition",
    sub: "Startup India, Govt. of India",
  },
  {

    
    id: 2,
    src: "/cert2.jpg",
    alt: "Certificate of Incorporation - Ministry of Corporate Affairs",
    label: "Certificate of Incorporation",
    sub: "Ministry of Corporate Affairs",
  },
  {
    id: 3,
    src: "/cert3.jpg",
    alt: "MCA Registration Document",
    label: "MCA Registration Document",
    sub: "Ministry of Corporate Affairs",
  },
];

export default function AwardsSection() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="w-full bg-[#f8f5ed] py-16 px-6 relative overflow-hidden">
      {/* Top diamond divider */}
      <div className="flex justify-center mb-10">
        <span
          className="w-3 h-3 bg-[#b5245a] inline-block"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
      </div>

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        {/* Decorative lines */}
        <div className="flex items-center justify-center gap-4 mb-2">
          <div className="flex-1 max-w-[80px] h-px bg-gradient-to-r from-transparent to-[#b5245a]/50" />
          <span
            className="text-[#b5245a] text-xs tracking-[0.4em] uppercase font-light"
            style={{ fontFamily: "var(--font-lexend)" }}
          >
            Excellence
          </span>
          <div className="flex-1 max-w-[80px] h-px bg-gradient-to-l from-transparent to-[#b5245a]/50" />
        </div>

        <h2 className="text-xl sm:text-3xl md:text-5xl font-bold italic tracking-wide text-[#b5245a]"
          style={{
            fontFamily: "var(--font-lexend)",
          }}
        >
          Awards{" "}
          <span className="not-italic text-[#b5245a] font-light">&amp;</span>{" "}
          Recognition
        </h2>

        {/* Underline accent */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="w-12 h-px bg-[#c8a96e]/40" />
          <span
            className="w-2 h-2 bg-[#b5245a] inline-block"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
          <div className="w-12 h-px bg-[#c8a96e]/40" />
        </div>
      </div>

      {/* Award cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {awards.map((award) => (
          <div
            key={award.id}
            className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer bg-white"
            onClick={() => setLightbox(award.src)}
          >
            {/* Fixed aspect ratio box — A4 proportions, no cropping */}
            <div className="relative w-full" style={{ paddingBottom: "141%" }}>
              <Image
                src={award.src}
                alt={award.alt}
                fill
                style={{ objectFit: "contain", padding: "12px" }}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Always visible label at bottom */}
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
              <p className="text-[#c8a96e] font-semibold text-sm">{award.label}</p>
              <p className="text-gray-500 text-xs mt-0.5">{award.sub}</p>
            </div>
            {/* Border glow */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-[#b5245a]/60 transition-all duration-300 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex items-center justify-center"
            style={{ maxWidth: "90vw", maxHeight: "90vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox}
              alt="Award"
              style={{
                maxWidth: "90vw",
                maxHeight: "90vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                borderRadius: "12px",
                boxShadow: "0 25px 60px rgba(0,0,0,0.8)",
              }}
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-9 h-9 bg-[#b5245a] rounded-full text-white flex items-center justify-center hover:bg-white hover:text-[#b5245a] transition-colors text-lg font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
