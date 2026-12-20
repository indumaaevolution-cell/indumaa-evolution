"use client";

import Link from "next/link";
import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────

const residentialProjects = [
  {
    name: "Gaurs The Islands",
    slug: "gaurs-the-islands",
    image: "/image copy 120.png",
    location: "Sector 4, Greater Noida West, Uttar Pradesh 201306",
    price: "On Request",
    type: "Residential",
  },
  {
    name: "Gulshan One29",
    slug: "gulshan-one29",
    image: "/image copy 121.png",
    location: "Sector 129, Noida, Uttar Pradesh 201304",
    price: "On Request",
    type: "Residential",
  },
];

// ─── Icons ─────────────────────────────────────────────────────────────────────

function LocationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#8b1a4a" />
      <circle cx="12" cy="9" r="2.5" fill="white" />
    </svg>
  );
}

function PriceIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <rect x="2" y="6" width="20" height="12" rx="2" fill="#8b1a4a" />
      <rect x="5" y="9" width="2" height="6" fill="white" />
      <rect x="8" y="9" width="2" height="6" fill="white" />
      <rect x="11" y="9" width="2" height="6" fill="white" />
      <rect x="14" y="9" width="2" height="6" fill="white" />
      <rect x="17" y="9" width="2" height="6" fill="white" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" fill="#8b1a4a" />
      <path d="M9 21V12h6v9" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function GreaterNoidaWestResidentialPage() {
  return (
    <main className="bg-[#f8f5ed] min-h-screen">

      {/* ── Hero ── */}
      <div className="relative w-full overflow-hidden h-[500px] sm:h-[600px] md:h-[750px]">
        <Image
          src="/image copy 13.png"
          alt="Greater Noida West Residential Projects"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30" />
      </div>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">
            HOME
          </Link>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium uppercase tracking-wide">PAGES</span>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-gray-800 font-semibold uppercase tracking-wide">RESIDENTIAL</span>
        </div>
      </div>

      {/* ── Projects Grid ── */}
      <section className="px-6 py-14">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {residentialProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

    </main>
  );
}

// ─── Project Card ──────────────────────────────────────────────────────────────

function ProjectCard({
  project,
}: {
  project: (typeof residentialProjects)[number];
}) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col">

      {/* Image with maroon border frame */}
      <div
        style={{
          padding: "10px",
          background: "#6b1535",
          borderRadius: "12px 12px 0 0",
        }}
      >
        <div className="relative overflow-hidden rounded-md" style={{ height: 240 }}>
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-4 flex-1">
        <h3 className="text-xl font-semibold text-gray-800">{project.name}</h3>

        {/* Location */}
        <div>
          <div className="flex items-start gap-2 mb-2">
            <LocationIcon />
            <span className="text-gray-600 text-sm leading-snug">
              <span className="font-medium text-gray-700">Location: </span>
              {project.location}
            </span>
          </div>
          <div className="border-b border-[#8b1a4a]/30" />
        </div>

        {/* Price */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <PriceIcon />
            <span className="text-gray-600 text-sm">
              <span className="font-medium text-gray-700">Price: </span>
              {project.price}
            </span>
          </div>
          <div className="border-b border-[#8b1a4a]/30" />
        </div>

        {/* Type */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <HomeIcon />
            <span className="text-gray-600 text-sm">
              <span className="font-medium text-gray-700">Type: </span>
              <span className="inline-block border border-gray-400 text-gray-700 text-xs px-2 py-0.5 rounded ml-1">
                {project.type}
              </span>
            </span>
          </div>
          <div className="border-b border-[#8b1a4a]/30" />
        </div>

        {/* View Details */}
        <div className="mt-auto pt-1">
          <Link
            href={`/projects/greater-noida-west/residential/${project.slug}`}
            className="inline-flex items-center gap-2 bg-[#6b1535] text-white text-xs font-bold uppercase tracking-widest px-5 py-3 rounded hover:bg-[#8b1a4a] transition-colors"
          >
            VIEW DETAILS
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
