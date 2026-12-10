"use client";

import Link from "next/link";

export default function HeroSlider() {
  return (
    <section className="w-full bg-white">
      {/* Video wrapper */}
      <div className="relative w-full overflow-hidden" style={{ height: "620px" }}>
        {/* Background video */}
        <video
          src="/indumaa.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Subtle dark overlay so any overlay elements stay visible */}
        <div className="absolute inset-0 bg-black/20 z-10" />

        {/* Bottom dot indicator with wavy notch */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20">
          <div
            className="bg-white px-6 pt-3 pb-2 flex items-center justify-center gap-2"
            style={{
              borderRadius: "50% 50% 0 0 / 30px 30px 0 0",
              minWidth: "80px",
            }}
          >
            {/* Single active dot since it's one continuous video */}
            <span className="w-3 h-3 rounded-full bg-[#b5245a] inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block" />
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
            <svg
              width="10"
              height="10"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              viewBox="0 0 24 24"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
          <span className="text-gray-500">HOME SLIDER</span>
        </nav>
      </div>
    </section>
  );
}
