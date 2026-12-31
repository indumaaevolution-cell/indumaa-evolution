"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ─── Intersection Observer Hook ───
function useOnScreen(ref: React.RefObject<Element | null>) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [ref]);

  return isIntersecting;
}

const whyCards = [
  {
    num: "01",
    title: "Why Trust indumaa evolution",
    desc: "indumaa evolution is the Best Real Estate Consultant in Delhi/NCR with a record number of sales, sustaining quality service with the help of our dedicated property consultants.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="32" fill="#f5f0e8" />
        <path d="M20 32c3-3 7-5 12-5s9 2 12 5" stroke="#c8a96e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M26 26c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#c8a96e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 36l3-3 4 4 8-8 5 5" stroke="#c8a96e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Customer Oriented",
    desc: "Our client-centric approach ensures properties tailored to your unique style, budget, and preferences, making us the best real estate consultant in Delhi/NCR.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="32" fill="#f5f0e8" />
        <circle cx="32" cy="26" r="7" stroke="#c8a96e" strokeWidth="2.5" />
        <path d="M18 46c0-7.7 6.3-14 14-14s14 6.3 14 14" stroke="#c8a96e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M28 20l1.5 3 3.5.5-2.5 2.5.5 3.5L28 28l-3 1.5.5-3.5-2.5-2.5 3.5-.5z" fill="#c8a96e" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Tech Enabled",
    desc: "Discover your dream property with listings matching your lifestyle and budget, guided by the Best Real Estate Consultant in Delhi/NCR.",
    icon: (
      <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="32" fill="#f5f0e8" />
        <circle cx="32" cy="32" r="8" stroke="#c8a96e" strokeWidth="2.5" />
        <path d="M32 16v4M32 44v4M16 32h4M44 32h4" stroke="#c8a96e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 22l3 3M39 39l3 3M22 42l3-3M39 25l3-3" stroke="#c8a96e" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  const founderSectionRef = useRef<HTMLDivElement>(null);
  const isFounderVisible = useOnScreen(founderSectionRef);

  return (
    <main className="w-full font-sans">

      {/* ── Hero Banner ── */}
      <section className="relative w-full h-[400px] sm:h-[580px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <Image
          src="/image copy 77.png"
          alt="About Us"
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
            About Us
          </h1>
          <div className="w-16 h-px bg-white/40" />
          {/* scroll indicator */}
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2 mt-3">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── Breadcrumb ── */}
      <div className="bg-gray-50 border-b border-gray-200 py-3 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-xs text-gray-500 uppercase tracking-wider font-semibold">
          <Link href="/" className="hover:text-[#b5245a] transition-colors">Home</Link>
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-gray-400">Pages</span>
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-[#b5245a]">About Us</span>
        </div>
      </div>

      {/* ── Company Info Section ── */}
      <section className="bg-[#f8f5ed] py-20 px-6 relative overflow-hidden">
        {/* faint India map watermark */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none select-none flex items-center justify-end pr-10">
          <svg viewBox="0 0 400 500" width="400" height="500" fill="#b5245a">
            <path d="M200 20 C160 40 120 60 100 100 C80 140 60 160 50 200 C40 240 60 280 80 300 C100 320 90 360 110 390 C130 420 160 450 200 470 C240 450 270 420 290 390 C310 360 300 320 320 300 C340 280 360 240 350 200 C340 160 320 140 300 100 C280 60 240 40 200 20Z" />
          </svg>
        </div>

        {/* left accent dot */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2">
          <span className="w-3 h-3 bg-[#b5245a] inline-block rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Sub label */}
          <p className="text-[#b5245a] italic text-sm mb-3" style={{ fontFamily: "Georgia, serif" }}>
            Get To Know About Indumaa Evolution
          </p>
          {/* red underline */}
          <div className="w-10 h-0.5 bg-[#b5245a] mb-6" />

          <h2 className="text-[#1a1a2e] text-2xl sm:text-3xl md:text-5xl font-black uppercase leading-tight mb-10">
            Best Real Estate Consultant In<br className="hidden sm:block" /> Delhi/NCR
          </h2>

          {/* Drop-cap paragraph */}
          <div className="text-gray-700 text-sm md:text-base leading-relaxed mb-5">
            <span
              className="float-left text-[#b5245a] font-black text-5xl sm:text-6xl leading-none mr-3 mt-1"
              style={{ fontFamily: "Georgia, serif" }}
            >
              M
            </span>
            r. Manish Singh, CEO &amp; Founder, often remarked that the brand trust in the Indian Real Estate Market, with an experience spanning across more than a decade, led its foundation to make real estate experience easier and accessible. The Indumaa Evolution Services Limited (RERA Reg.) brings together a group of energised real estate consultants offering a diverse catalogue.
          </div>

          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-5 clear-both">
            Under the leadership of our founder, we have managed to establish ourselves as the Best Real Estate Consultant in Delhi/NCR by creating history in Sales Number and raising the bar with Customer Satisfaction Ratio in residential property as well as commercial property.
          </p>

          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            Comprising over 300 highly trained real estate consultant, We deal with leading real estate giants like Lodha, Tata, Godrej, DLF, Elan, M3M, Paras Buildtech, Experion, and many more and manage a portfolio of all kinds of commercial and residential properties that include apartments, flats, villas, plots, duplexes, penthouses, farmhouses, commercial shops, offices, showrooms, plazas, malls, and more with a present client base of 15,000+ happy investors and over 25000+ satisfying deals till date making indumaa evolution Best Real Estate Consultant In Delhi/NCR.
          </p>
        </div>

        {/* bottom diamond divider */}
        <div className="flex justify-center mt-16">
          <span className="w-3 h-3 bg-[#b5245a] inline-block" style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
        </div>
      </section>

      {/* ── Founder Section ── */}
      <section 
        ref={founderSectionRef}
        className="bg-[#f8f5ed] py-16 px-4 sm:px-6 relative overflow-hidden"
      >
        {/* faint India map watermark left */}
        <div className="absolute left-0 top-0 w-1/2 h-full opacity-5 pointer-events-none select-none flex items-center justify-start pl-10">
          <svg viewBox="0 0 400 500" width="400" height="500" fill="#b5245a">
            <path d="M200 20 C160 40 120 60 100 100 C80 140 60 160 50 200 C40 240 60 280 80 300 C100 320 90 360 110 390 C130 420 160 450 200 470 C240 450 270 420 290 390 C310 360 300 320 320 300 C340 280 360 240 350 200 C340 160 320 140 300 100 C280 60 240 40 200 20Z" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch relative z-10">
          {/* Founder Image - Animates from Left */}
           <div 
             className={`relative transition-all duration-1000 ease-out transform ${
               isFounderVisible ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
             }`}
           >
             {/* Decorative background element */}
             <div className="absolute -inset-4 bg-[#b5245a]/5 rounded-3xl -rotate-2 pointer-events-none" />
             
             <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] h-full min-h-[400px] lg:min-h-[500px] border-4 border-white group">
               <Image
                 src="/ceo1.png"
                 alt="Mr. Manish Singh - CEO & Founder"
                 fill
                 className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                 sizes="(max-width: 1024px) 100vw, 50vw"
               />
               {/* Subtle inner glow/overlay */}
               <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
             </div>
           </div>

          {/* Founder Text - Animates from Right */}
          <div 
            className={`transition-all duration-1000 ease-out delay-200 transform ${
              isFounderVisible ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"
            }`}
          >
            <p className="text-[#b5245a] italic text-sm mb-2" style={{ fontFamily: "Georgia, serif" }}>
              About Our Founder
            </p>
            <div className="w-10 h-0.5 bg-[#b5245a] mb-6" />

            <div className="text-gray-700 text-sm md:text-base leading-relaxed mb-5">
              <span
                className="float-left text-[#b5245a] font-black text-5xl sm:text-6xl leading-none mr-3 mt-1"
                style={{ fontFamily: "Georgia, serif" }}
              >
                M
              </span>
              r. Manish What sets us apart is the belief that real estate is more than just business; it&apos;s a responsibility. A responsibility to uplift communities, empower individuals, and shape environments that inspire growth and harmony. Guided by this purpose, we continue to focus on delivering projects that positively impact lives and stand the test of time.
            </div>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-5 clear-both">
              What sets us apart is the belief that real estate is more than just business; it&apos;s a responsibility. A responsibility to uplift communities, empower individuals, and shape environments that inspire growth and harmony. Guided by this purpose, we continue to focus on delivering projects that positively impact lives and stand the test of time.
            </p>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-5">
              With the dedication of our talented team, we strive to build lasting relationships with every client, ensuring that each development reflects integrity, innovation, and trust. For us, success lies not only in the structures we create but in the lives we touch along the way.
            </p>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-8">
              Taking time out from his busy schedule, he loves to read books about business and takes immense enjoyment in writing about his experience as a real estate professional.
            </p>

            <Link
              href="/contact"
              className="inline-block bg-[#1a1a2e] text-white font-bold text-sm px-10 py-4 uppercase tracking-widest hover:bg-[#b5245a] transition-colors shadow-lg"
            >
              CONTACT NOW
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Only Indumaa Evolution ── */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-[#b5245a]" />
              <p className="text-[#b5245a] text-sm font-semibold tracking-widest uppercase">Why Choose Us</p>
              <div className="w-8 h-px bg-[#b5245a]" />
            </div>
            <h2 className="text-[#1a1a2e] text-3xl md:text-4xl font-bold"
              style={{ fontFamily: "var(--font-playfair)" }}>
              Why Only <span className="text-[#b5245a]">Indumaa Evolution</span>?
            </h2>
            <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto">
              Trusted by thousands of clients across India and Dubai for unmatched real estate expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyCards.map((card) => (
              <div
                key={card.num}
                className="bg-[#f8f5ed] rounded-2xl p-8 shadow-sm border border-[#e8e0d0] relative group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* opening quote */}
                <div className="text-[#b5245a] text-4xl font-black leading-none mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  &ldquo;
                </div>

                {/* icon centered */}
                <div className="flex justify-center mb-5">
                  {card.icon}
                </div>

                <h3 className="text-[#1a1a2e] font-bold text-lg text-center mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}>
                  {card.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed text-center">
                  {card.desc}
                </p>

                {/* bottom row */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#e8e0d0]">
                  <span className="text-[#b5245a] font-bold text-sm">{card.num}.</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#b5245a]/40" />
                    ))}
                  </div>
                  <div className="text-[#b5245a] text-xl font-black leading-none" style={{ fontFamily: "Georgia, serif" }}>
                    &rdquo;
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
