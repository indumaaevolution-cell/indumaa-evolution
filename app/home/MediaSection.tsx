"use client";

import { useState } from "react";
import Image from "next/image";

const mediaItems = [
  {
    id: 1,
    src: "/indumaa.jpeg",
    alt: "Property Bhaskar - प्रॉपर्टी भास्कर news article",
    label: "Partner Award",
    tag: "Certificate ",
    ratio: "130%",
  },
  {
    id: 2,
    src: "/aw3.jpeg",
    alt: "Dainik Bhaskar - Manish Singh real estate article",
    label: "Danube Properties",
    tag: "Certificate",
    ratio: "130%",
  },
  {
    id: 3,
    src: "/indumaa1.jpeg",
    alt: "Jewar airport industrial infra - Manish Singh",
    label: "MSME",
    tag: "Certificate",
    ratio: "130%",
  },
  {
    id: 4,
    src: "/aw4.jpeg",
    alt: "Jewar airport industrial infra - Manish Singh",
    label: "Property Bhaskar",
    tag: "Media",
    ratio: "100%",
  },
  {
    id: 5,
    src: "/aw5.jpeg",
    alt: "Certificate of Recognition - Startup India",
    label: "Dainik Bhaskar",
    tag: "News",
    ratio: "100%",
  },
  {
    id: 6,
    src: "/aw6.jpeg",
    alt: "GST Registration Certificate",
    label: "Jewar Airport Coverage",
    tag: "press",
    ratio: "100%",
  },
  // {
  //   id: 6,
  //   src: "/ab5.jpeg",
  //   alt: "Additional media coverage",
  //   label: "Media Coverage",
  //   tag: "Media",
  // },
];

const tagColors: Record<string, string> = {
  Press: "bg-blue-500/20 text-blue-300",
  Media: "bg-purple-500/20 text-purple-300",
  Certificate: "bg-[#c8a96e]/20 text-[#c8a96e]",
};

export default function MediaSection() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="w-full bg-[#f8f5ed] pb-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {mediaItems.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer bg-white"
            onClick={() => setLightbox(item.src)}
          >
            {/* Fixed height — full image visible, no cropping */}
            <div className="relative w-full" style={{ height: "320px" }}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                style={{ objectFit: "contain", backgroundColor: "#fff" }}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              <div className="flex items-center justify-between">
                <p className="text-white text-xs font-semibold">{item.label}</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tagColors[item.tag]}`}>
                  {item.tag}
                </span>
              </div>
            </div>
            {/* Border */}
            <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 group-hover:ring-[#b5245a]/50 transition-all duration-300 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex items-center justify-center w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox}
              alt="Media"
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
