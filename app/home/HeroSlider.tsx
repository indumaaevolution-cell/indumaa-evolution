"use client";

import Link from "next/link";

export default function HeroSlider() {
  return (
    <section className="w-full" style={{ height: "calc(100vh - 60px)", overflow: "hidden", position: "relative" }}>
      {/* Background Video */}
      <div className="relative w-full h-full overflow-hidden">
        <video
          src="/indumaa.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20 z-20 pointer-events-none" />
      </div>
    </section>
  );
}
