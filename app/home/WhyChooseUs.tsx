"use client";
"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, duration: number = 1800, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const stats = [
  { num: 10, suffix: "+", label: "Years Experience" },
  { num: 500, suffix: "+", label: "Happy Clients" },
  { num: 50, suffix: "+", label: "Projects Delivered" },
  { num: 2, suffix: "", label: "Countries: India & Dubai" },
];

function StatItem({ num, suffix, label, animate }: { num: number; suffix: string; label: string; animate: boolean }) {
  const count = useCountUp(num, 1800, animate);
  return (
    <div className="flex flex-col items-center text-center px-4">
      <span className="text-2xl font-extrabold text-[#b5245a]">
        {count}{suffix}
      </span>
      <span className="text-xs text-gray-500 mt-1 font-medium tracking-wide">{label}</span>
    </div>
  );
}

const features = [
  {
    num: "01",
    title: "Expert Leadership",
    desc: "Guided by the visionary real estate tycoon Mr. Manish Singh, ensuring trusted, strategic, and future-ready decisions for every client.",
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Professional Team",
    desc: "We operate with highly experienced industry experts dedicated to delivering value-driven, world-class real estate services at every step.",
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Strong Market Presence",
    desc: "A trusted brand in Delhi NCR and Dubai, offering diverse, high-quality real estate solutions across the most prime locations.",
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Commitment to Trust & Quality",
    desc: "From planning to delivery, we ensure full transparency, reliability, and premium standards that consistently exceed client expectations.",
    icon: (
      <svg width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="w-full pt-16 pb-24 px-6 relative overflow-hidden" style={{ backgroundColor: "#f8f5ed" }}>

      {/* Decorative background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30" aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, #b5245a18 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#b5245a] to-transparent opacity-40" />

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-14 relative z-10">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-[#b5245a]" />
          <p className="text-[#b5245a] text-sm font-semibold tracking-widest uppercase" style={{ fontFamily: "var(--font-lexend)" }}>Why Choose Us</p>
          <div className="w-8 h-px bg-[#b5245a]" />
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-snug" style={{ fontFamily: "var(--font-playfair)" }}>
          Strong presence in <span className="text-[#b5245a]">Delhi NCR</span> and <span className="text-[#b5245a]">Dubai</span>
        </h2>
        <p className="text-gray-500 text-sm mt-3 max-w-xl mx-auto" style={{ fontFamily: "var(--font-lexend)" }}>
          Delivering trusted real estate advisory backed by experience, expertise and an unwavering commitment to client success.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {features.map((f) => (
          <div
            key={f.num}
            className="group relative bg-white rounded-2xl p-7 flex flex-col gap-5 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            style={{
              boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
              borderTop: "3px solid #f8f5ed",
            }}
          >
            {/* Hover top border */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#b5245a] to-[#e0527a] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />

            {/* Number — top right */}
            <span className="absolute top-5 right-5 text-xs font-bold tracking-widest text-gray-300 group-hover:text-[#b5245a] transition-colors duration-300">
              {f.num}
            </span>

            {/* Icon circle */}
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-[#b5245a] transition-all duration-300 group-hover:scale-110"
              style={{ background: "linear-gradient(135deg, #fce8ef 0%, #f9d4e2 100%)" }}
            >
              {f.icon}
            </div>

            {/* Title */}
            <h3 className="text-gray-900 font-bold text-base leading-snug" style={{ fontFamily: "var(--font-playfair)" }}>
              {f.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed flex-1" style={{ fontFamily: "var(--font-lexend)" }}>
              {f.desc}
            </p>

            {/* Bottom accent */}
            <div className="w-8 group-hover:w-16 h-0.5 bg-gradient-to-r from-[#b5245a] to-[#e0527a] transition-all duration-300 rounded-full" />
          </div>
        ))}
      </div>

      {/* Bottom stats bar */}
      <div className="max-w-7xl mx-auto mt-14 relative z-10" ref={statsRef}>
        <div className="bg-white rounded-2xl px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-gray-100"
          style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}
        >
          {stats.map((s) => (
            <StatItem key={s.label} num={s.num} suffix={s.suffix} label={s.label} animate={animate} />
          ))}
        </div>
      </div>

    </section>
  );
}
