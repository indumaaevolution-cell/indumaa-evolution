"use client";

import { useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "BL Singh",
    rating: 5,
    text: "Working with INDUMAA EVOLUTION was a game-changer for our factory automation setup. Their team understood our needs and delivered a fully integrated solution with zero downtime.",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=200&q=80",
    num: "05",
  },
  {
    id: 2,
    name: "Praveen Singh",
    rating: 4,
    text: "INDUMAA's team provided top-tier support for our solar energy project. Their engineers are knowledgeable and committed, and the results exceeded our expectations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    num: "01",
  },
  {
    id: 3,
    name: "Deepa Sekhawat",
    rating: 5,
    text: "We've worked with many vendors, but INDUMAA stands out for their responsiveness and product quality. Their customized automation unit helped increase our production by 25%.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    num: "02",
  },
  {
    id: 4,
    name: "Amit Sharma",
    rating: 5,
    text: "The property advisory services provided by Indumaa Evolution were exceptional. They helped us find our dream home in Dubai within our budget. Highly recommended!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    num: "03",
  },
  {
    id: 5,
    name: "Riya Kapoor",
    rating: 5,
    text: "Indumaa Evolution made our investment in Noida Extension absolutely seamless. Professional, transparent, and always available to answer questions.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    num: "04",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="15" height="15" fill={i < count ? "#b5245a" : "#ddd"} viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [start, setStart] = useState(0);

  // On mobile show 1 card, on desktop 3
  const isMobileVisible = 1;
  const totalDots = testimonials.length;
  const prev = () => setStart((s) => Math.max(0, s - 1));
  const next = () => setStart((s) => Math.min(testimonials.length - 1, s + 1));

  return (
    <section className="w-full bg-[#f8f8fb] py-14 sm:py-20 px-4 sm:px-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-16">
        <div className="w-8 h-0.5 bg-[#b5245a] mx-auto mb-4" />
        <p className="text-[#b5245a] text-sm italic mb-3">What said about us</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">Testimonials</h2>
      </div>

      {/* Mobile: single card slider */}
      <div className="max-w-6xl mx-auto">
        {/* Mobile slider */}
        <div className="flex sm:hidden items-center gap-3">
          <button
            onClick={prev}
            disabled={start === 0}
            aria-label="Previous"
            className="shrink-0 w-9 h-9 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-[#b5245a] disabled:opacity-25 transition-colors"
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex-1">
            {(() => {
              const t = testimonials[start];
              return (
                <div className="rounded-2xl flex flex-col gap-4 p-6 bg-[#1a1a2e] text-white shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-[#b5245a]">
                      <Image src={t.avatar} alt={t.name} fill style={{ objectFit: "cover", objectPosition: "top" }} sizes="48px" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{t.name}</p>
                      <div className="mt-1"><StarRating count={t.rating} /></div>
                    </div>
                  </div>
                  <div className="text-[#b5245a] text-4xl font-serif leading-none select-none -mb-2">"</div>
                  <p className="text-sm leading-7 italic text-gray-300">{t.text}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-xs font-bold tracking-widest text-gray-400">{t.num}.</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, di) => (
                        <span key={di} className="w-1.5 h-1.5 rounded-full inline-block bg-white/20" />
                      ))}
                    </div>
                    <div className="text-[#b5245a] text-2xl font-serif leading-none select-none rotate-180">"</div>
                  </div>
                </div>
              );
            })()}
          </div>

          <button
            onClick={next}
            disabled={start >= testimonials.length - 1}
            aria-label="Next"
            className="shrink-0 w-9 h-9 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-[#b5245a] disabled:opacity-25 transition-colors"
          >
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Desktop: 3 cards slider */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={() => setStart((s) => Math.max(0, s - 1))}
            disabled={start === 0}
            aria-label="Previous"
            className="shrink-0 w-10 h-10 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-[#b5245a] disabled:opacity-25 transition-colors"
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex gap-5 flex-1">
            {testimonials.slice(start, start + 3).map((t, i) => {
              const isCenter = i === 1;
              return (
                <div
                  key={t.id}
                  className={`flex-1 rounded-2xl flex flex-col gap-4 p-7 transition-all duration-300 ${
                    isCenter ? "bg-[#1a1a2e] text-white shadow-2xl" : "bg-white text-gray-800 shadow-md border border-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-[#b5245a]">
                      <Image src={t.avatar} alt={t.name} fill style={{ objectFit: "cover", objectPosition: "top" }} sizes="56px" />
                    </div>
                    <div>
                      <p className={`font-bold text-sm ${isCenter ? "text-white" : "text-gray-900"}`}>{t.name}</p>
                      <div className="mt-1"><StarRating count={t.rating} /></div>
                    </div>
                  </div>
                  <div className="text-[#b5245a] text-5xl font-serif leading-none select-none -mb-2">"</div>
                  <p className={`text-sm leading-7 italic flex-1 ${isCenter ? "text-gray-300" : "text-gray-500"}`}>{t.text}</p>
                  <div className={`flex items-center justify-between pt-4 border-t ${isCenter ? "border-white/10" : "border-gray-100"}`}>
                    <span className={`text-xs font-bold tracking-widest ${isCenter ? "text-gray-400" : "text-gray-300"}`}>{t.num}.</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, di) => (
                        <span key={di} className={`w-1.5 h-1.5 rounded-full inline-block ${isCenter ? "bg-white/20" : "bg-gray-200"}`} />
                      ))}
                    </div>
                    <div className="text-[#b5245a] text-3xl font-serif leading-none select-none rotate-180">"</div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setStart((s) => Math.min(testimonials.length - 3, s + 1))}
            disabled={start >= testimonials.length - 3}
            aria-label="Next"
            className="shrink-0 w-10 h-10 rounded-full bg-[#1a1a2e] text-white flex items-center justify-center hover:bg-[#b5245a] disabled:opacity-25 transition-colors"
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2 mt-8 sm:mt-10">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setStart(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === start ? "w-6 h-3 bg-[#b5245a]" : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
