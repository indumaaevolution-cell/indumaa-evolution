"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const partners = [
  { id: 1,  src: "/cl5.jpg",  name: "Shapoorji Pallonji" },
  { id: 2,  src: "/cl6.jpg",  name: "ACE" },
  { id: 3,  src: "/cl7.jpg",  name: "CRC Building Values" },
  { id: 4,  src: "/cl8.jpg",  name: "Golden I" },
  { id: 5,  src: "/cl9.jpg",  name: "Group 108" },
  { id: 6,  src: "/cl10.jpg", name: "NX One" },
  { id: 7,  src: "/cl12.jpg", name: "Eye of Noida" },
  { id: 8,  src: "/cl14.jpg", name: "Palm Olympia" },
  { id: 9,  src: "/cl15.jpg", name: "Gaurs" },
  { id: 10, src: "/cl16.jpg", name: "Binghatti" },
  { id: 11, src: "/cl17.jpg", name: "Elan" },
  { id: 12, src: "/cl18.jpg", name: "Azizi Developments" },
  { id: 13, src: "/cl1.jpg",  name: "Vincitore Group" },
  { id: 14, src: "/cl2.jpg",  name: "L&T" },
  { id: 15, src: "/cl3.jpg",  name: "Godrej Properties" },
  { id: 16, src: "/cl4.jpg",  name: "Emaar" },
  { id: 17, src: "/logo-apex-square.webp", name: "Apex Park Square" },
  { id: 18, src: "/cl19.jpg", name: "Prestige Group" },
  { id: 19, src: "/cl20.jpg", name: "DLF" },
  { id: 20, src: "/cl21.jpg", name: "BPTP" },
  { id: 21, src: "/cl22.jpg", name: "M3M" },
];

// Duplicate for seamless infinite loop
const allPartners = [...partners, ...partners];

export default function PartnersSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let pos = 0;
    const speed = 0.6; // px per frame
    const singleWidth = track.scrollWidth / 2;

    const step = () => {
      pos += speed;
      if (pos >= singleWidth) pos = 0;
      track.style.transform = `translateX(-${pos}px)`;
      raf = requestAnimationFrame(step);
    };

    let raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="w-full bg-[#12121f] py-5 overflow-hidden border-t border-b border-white/5">
      {/* Title */}
      <p className="text-center text-[#b5245a] text-xs font-bold tracking-[0.3em] uppercase mb-5">
        Our Trusted Developer Partners
      </p>

      {/* Infinite marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 h-full w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #12121f, transparent)" }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 h-full w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #12121f, transparent)" }} />

        <div
          ref={trackRef}
          className="flex items-center gap-10 w-max"
          style={{ willChange: "transform" }}
        >
          {allPartners.map((p, i) => (
            <div
              key={`${p.id}-${i}`}
              className="shrink-0 flex items-center justify-center bg-white rounded-lg px-5 py-3"
              style={{ width: "180px", height: "100px" }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={p.src}
                  alt={p.name}
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="140px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
