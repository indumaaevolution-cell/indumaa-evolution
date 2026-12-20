"use client";

import Image from "next/image";
import Link from "next/link";

export default function VisionMissionPage() {
  return (
    <main className="w-full font-sans">

      {/* ── Hero Banner ── */}
      <section className="relative w-full h-[400px] sm:h-[580px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <Image
          src="/image.png"
          alt="Vision & Mission"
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
            Vision &amp; Mission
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
          <span className="text-gray-400">About</span>
          <svg width="12" height="12" fill="none" stroke="#b5245a" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-[#b5245a]">Vision &amp; Mission</span>
        </div>
      </div>

      {/* ── Mission & Vision Cards ── */}
      <section className="bg-[#f8f5ed] py-20 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Section header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="w-8 h-px bg-[#b5245a]" />
              <p className="text-[#b5245a] text-sm font-semibold tracking-widest uppercase">Our Core</p>
              <div className="w-8 h-px bg-[#b5245a]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}>
              What Drives <span className="text-[#b5245a]">Indumaa Evolution</span>
            </h2>
          </div>

          {/* Two cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Mission Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#b5245a] to-[#e0527a]" />
              <div className="p-8 md:p-10">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: "linear-gradient(135deg, #fce8ef 0%, #f9d4e2 100%)" }}>
                  <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" stroke="#b5245a" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="5" stroke="#b5245a" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="2" fill="#b5245a" />
                    <line x1="3" y1="5" x2="10.5" y2="11" stroke="#b5245a" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="text-[#1a1a2e] text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}>
                  Our Mission
                </h3>
                <div className="w-10 h-0.5 bg-[#b5245a] mb-5" />
                <p className="text-gray-600 text-base leading-relaxed">
                  To simplify and elevate the real estate journey by delivering transparent, reliable, and
                  value-driven consulting services. We strive to empower clients with informed decisions
                  through expert guidance, strong market knowledge, and ethical practices — ensuring
                  long-term trust, satisfaction, and growth in every residential and commercial
                  investment.
                </p>
                {/* Key points */}
                <ul className="mt-6 space-y-2">
                  {["Transparent & reliable consulting", "Expert market guidance", "Client-first approach"].map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="w-5 h-5 rounded-full bg-[#fce8ef] flex items-center justify-center shrink-0">
                        <svg width="10" height="10" fill="none" viewBox="0 0 24 24">
                          <path d="M20 6L9 17l-5-5" stroke="#b5245a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#1a1a2e] to-[#3a3a5e]" />
              <div className="p-8 md:p-10">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: "linear-gradient(135deg, #e8e8f5 0%, #d4d4ee 100%)" }}>
                  <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#1a1a2e" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="12" cy="12" r="3" stroke="#1a1a2e" strokeWidth="1.8" />
                  </svg>
                </div>
                <h3 className="text-[#1a1a2e] text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-playfair)" }}>
                  Our Vision
                </h3>
                <div className="w-10 h-0.5 bg-[#1a1a2e] mb-5" />
                <p className="text-gray-600 text-base leading-relaxed">
                  To be India&apos;s most trusted and admired real estate consulting brand, setting new
                  benchmarks in sales excellence, customer satisfaction, and professionalism. We
                  envision building lasting relationships while expanding our footprint across key
                  markets, driven by innovation, integrity, and a client-first approach.
                </p>
                {/* Key points */}
                <ul className="mt-6 space-y-2">
                  {["India's most trusted real estate brand", "Sales excellence & professionalism", "Innovation & integrity driven"].map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="w-5 h-5 rounded-full bg-[#e8e8f5] flex items-center justify-center shrink-0">
                        <svg width="10" height="10" fill="none" viewBox="0 0 24 24">
                          <path d="M20 6L9 17l-5-5" stroke="#1a1a2e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Values Strip ── */}
      <section className="bg-[#1a1a2e] py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-white text-2xl md:text-3xl font-bold"
              style={{ fontFamily: "var(--font-playfair)" }}>
              Our Core <span className="text-[#b5245a]">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: "🤝", title: "Trust", desc: "Building relationships on honesty and integrity" },
              { icon: "💡", title: "Innovation", desc: "Embracing smart solutions for real estate" },
              { icon: "⭐", title: "Excellence", desc: "Delivering world-class service every time" },
              { icon: "❤️", title: "Client First", desc: "Your goals are our priority, always" },
            ].map((val) => (
              <div key={val.title}
                className="bg-white/5 rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl mb-3">{val.icon}</div>
                <h4 className="text-white font-bold text-base mb-2">{val.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#f8f5ed] py-14 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Ready to Work With Us?
          </h2>
          <p className="text-gray-500 text-sm mb-7">
            Let our expert team guide you to the perfect real estate investment.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contact"
              className="bg-[#b5245a] text-white font-bold text-sm px-8 py-3 rounded-lg hover:bg-[#8f1a46] transition-colors tracking-widest uppercase">
              Contact Us
            </Link>
            <Link href="/about/schedule-meeting"
              className="border border-[#b5245a] text-[#b5245a] font-bold text-sm px-8 py-3 rounded-lg hover:bg-[#b5245a] hover:text-white transition-colors tracking-widest uppercase">
              Schedule Meeting
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
