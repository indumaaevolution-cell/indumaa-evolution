"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  { type: "video", src: "/indumaa.mp4" },
  { type: "image", src: "/ab1.jpeg", alt: "Indumaa Evolution" },
  { type: "image", src: "/aw2.jpeg", alt: "Indumaa Evolution workspace" },
  
];

const TOTAL = slides.length;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((s) => (s + 1) % TOTAL);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((s) => (s - 1 + TOTAL) % TOTAL);
  const next = () => setCurrent((s) => (s + 1) % TOTAL);

  return (
    <section className="w-full bg-white">
      {/* Slider wrapper */}
      <div className="relative w-full overflow-hidden" style={{ height: "620px" }}>

        {/* Slides */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {slide.type === "video" ? (
              <video
                src={slide.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <Image
                src={slide.src}
                alt={slide.alt ?? ""}
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                sizes="100vw"
                priority={i === 0}
              />
            )}
          </div>
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20 z-20 pointer-events-none" />

        {/* Left Arrow */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 hover:bg-[#b5245a] text-white flex items-center justify-center transition-colors duration-200"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 hover:bg-[#b5245a] text-white flex items-center justify-center transition-colors duration-200"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Bottom dot indicator */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30">
          <div
            className="bg-white px-6 pt-3 pb-2 flex items-center justify-center gap-2"
            style={{ borderRadius: "50% 50% 0 0 / 30px 30px 0 0", minWidth: "80px" }}
          >
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? "w-4 h-3 bg-[#b5245a]" : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Breadcrumb bar */}
      <div className="w-full bg-white border-t border-gray-100 py-3 px-6">
        <nav className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 tracking-wider uppercase">
          <Link href="/" className="hover:text-[#b5245a] transition-colors">
            HOME
          </Link>
          <span className="text-[#b5245a]">
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
          <span className="text-gray-500">HOME SLIDER</span>
        </nav>
      </div>
    </section>
  );
}
