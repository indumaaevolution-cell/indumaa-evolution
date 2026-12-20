"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Slider images ─────────────────────────────────────────────────────────────
const sliderImages = [
  "/image copy 94.png",
  "/image copy 96.png",
  "/image copy 97.png",
];

// ─── Project tabs ──────────────────────────────────────────────────────────────
const projectTabs = [
  "Vincitore Wellness Estate",
  "Vincitore Aqua Dimore Premium",
  "Vincitore Aqua Flora Premium",
];

// ─── Stats per tab ─────────────────────────────────────────────────────────────
const tabStats: Record<string, { icon: React.ReactNode; value: string; label: string }[]> = {
  "Vincitore Wellness Estate": [
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="13" rx="2" stroke="#c9a84c" strokeWidth="1.6" />
          <path d="M8 7V5a4 4 0 018 0v2" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="12" y1="12" x2="12" y2="15" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
      value: "2000,000",
      label: "OF CURATED Lifestyle Spaces",
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path d="M12 2C9 5 7 8 8 11c-2-1-3-3-3-5C3 10 2 14 5 17c1 2 3 3 5 4v-3c2 1 3 3 3 5 2-1 4-3 4-6 0-2-1-4-3-5 1-2 1-4 0-6-1 2-3 3-2 5-1-2-1-5 0-9z" fill="#c9a84c" />
        </svg>
      ),
      value: "65+",
      label: "Exclusive Wellness Experiences",
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path d="M4 21v-2a4 4 0 014-4h1" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="9" cy="7" r="4" stroke="#c9a84c" strokeWidth="1.6" />
          <path d="M15 3v6M12 6h6" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
      value: "8",
      label: "Floors of Wellness living",
    },
  ],
  "Vincitore Aqua Dimore Premium": [
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path d="M12 2L4 14h16L12 2z" stroke="#c9a84c" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="6" y1="17" x2="6" y2="21" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="17" x2="12" y2="21" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="17" x2="18" y2="21" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      value: "500+",
      label: "Luxury Residences",
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" stroke="#c9a84c" strokeWidth="1.6" />
          <path d="M12 7v5l3 3" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
      value: "40+",
      label: "World-Class Amenities",
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#c9a84c" strokeWidth="1.6" />
          <path d="M9 12l2 2 4-4" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      value: "12",
      label: "Floors of Premium Living",
    },
  ],
  "Vincitore Aqua Flora Premium": [
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path d="M12 22V12M12 12C12 7 7 4 3 6c3 1 6 4 6 8M12 12c0-5 5-8 9-6-3 1-6 4-6 8" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      value: "300+",
      label: "Green Spaces",
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <path d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" stroke="#c9a84c" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="6" r="2.5" stroke="#c9a84c" strokeWidth="1.5" />
        </svg>
      ),
      value: "50+",
      label: "Flora Species",
    },
    {
      icon: (
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" stroke="#c9a84c" strokeWidth="1.6" />
          <line x1="12" y1="8" x2="12" y2="13" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1" fill="#c9a84c" />
        </svg>
      ),
      value: "10",
      label: "Floors of Flora Living",
    },
  ],
};

// ─── Floor plan tabs ───────────────────────────────────────────────────────────
const floorPlanTabs = ["Maze Garden", "Bliss Lounge", "Celestial Ponds", "Gymnasium"];

const floorPlanContent: Record<string, { title: string; desc: string; img: string }> = {
  "Maze Garden": {
    title: "A Journey to Mindful Exploration",
    desc: "Step into an enchanting green labyrinth designed to calm the mind and awaken the senses. The Maze Garden at Vincitore Wellness Estate is more than a scenic escape — it is a therapeutic pathway where every turn encourages reflection, focus, and inner peace. Surrounded by oxygen-rich landscapes, fragrant flora, and nature-immersive pathways, this tranquil maze becomes a living meditation.",
    img: "/image copy 95.png",
  },
  "Bliss Lounge": {
    title: "Unwind in Pure Serenity",
    desc: "The Bliss Lounge is a sanctuary of calm and comfort, designed to help residents decompress and reconnect with themselves. With curated wellness lighting, plush seating, and soothing soundscapes, every moment spent here becomes a restorative experience for the mind, body, and soul.",
    img: "/image copy 8.png",
  },
  "Celestial Ponds": {
    title: "Healing Waters Beneath Open Skies",
    desc: "Celestial Ponds offer a unique hydrotherapy experience surrounded by lush greenery and open skies. The naturally inspired water features create a space for reflection and relaxation, blending the science of water therapy with the beauty of organic landscape design.",
    img: "/image copy 9.png",
  },
  "Gymnasium": {
    title: "Scientifically Engineered Fitness",
    desc: "The Vincitore Gymnasium is built for performance and wellness in equal measure. State-of-the-art equipment, climate-controlled interiors, and expert-designed training zones ensure that every workout is both effective and enjoyable, backed by scientific principles of physical health.",
    img: "/image copy 10.png",
  },
};

// ─── Layout plans ──────────────────────────────────────────────────────────────
const layoutPlans = [
  { label: "Studio",      img: "/image copy 16.png" },
  { label: "1 Bedroom",  img: "/image copy 16.png" },
  { label: "1.5 Bedroom",img: "/image copy 16.png" },
  { label: "2 Bedroom",  img: "/image copy 16.png" },
];

// ─── Amenities ─────────────────────────────────────────────────────────────────
const amenities = [
  "CAFETERIA COURT","POWER BACKUP","LIFT",
  "SECURITY","SERVICE LIFT","VISITOR PARKING",
  "GYMNASIUM","RAIN WATER HARVESTING","AIR CONDITIONED",
  "EARTHQUAKE RESISTANT","TIER-3 SECURITY SYSTEM","LARGE OPEN SPACE",
  "GRAND ENTRANCE LOBBY","KID PLAY AREA","EVENT SPACE & AMPHITHEATRE",
];

function AmenityIcon({ label }: { label: string }) {
  const c = "#8b1a4a";
  const s = 34;
  switch (label) {
    case "CAFETERIA COURT": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M18 8h1a4 4 0 010 8h-1" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><line x1="6" y1="1" x2="6" y2="4" stroke={c} strokeWidth="1.8" strokeLinecap="round" /><line x1="10" y1="1" x2="10" y2="4" stroke={c} strokeWidth="1.8" strokeLinecap="round" /><line x1="14" y1="1" x2="14" y2="4" stroke={c} strokeWidth="1.8" strokeLinecap="round" /></svg>;
    case "POWER BACKUP": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8" /><line x1="12" y1="8" x2="12" y2="13" stroke={c} strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="16" r="1" fill={c} /></svg>;
    case "LIFT": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke={c} strokeWidth="1.8" /><line x1="12" y1="3" x2="12" y2="21" stroke={c} strokeWidth="1.5" /><path d="M7 10l2-3 2 3" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M15 14l2 3 2-3" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "SECURITY": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="5" y="2" width="14" height="20" rx="2" stroke={c} strokeWidth="1.8" /><circle cx="12" cy="12" r="3" stroke={c} strokeWidth="1.5" /></svg>;
    case "SERVICE LIFT": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke={c} strokeWidth="1.8" /><path d="M9 10l3-3 3 3" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><line x1="12" y1="7" x2="12" y2="17" stroke={c} strokeWidth="1.5" strokeLinecap="round" /></svg>;
    case "VISITOR PARKING": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="12" rx="2" stroke={c} strokeWidth="1.8" /><path d="M5 19v2M19 19v2" stroke={c} strokeWidth="1.8" strokeLinecap="round" /><path d="M2 13h20" stroke={c} strokeWidth="1.5" /><circle cx="7" cy="16" r="1.5" fill={c} /><circle cx="17" cy="16" r="1.5" fill={c} /></svg>;
    case "GYMNASIUM": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><line x1="6" y1="12" x2="18" y2="12" stroke={c} strokeWidth="2" strokeLinecap="round" /><rect x="2" y="10" width="4" height="4" rx="1" stroke={c} strokeWidth="1.5" /><rect x="18" y="10" width="4" height="4" rx="1" stroke={c} strokeWidth="1.5" /><line x1="10" y1="12" x2="14" y2="12" stroke={c} strokeWidth="4" strokeLinecap="round" /></svg>;
    case "RAIN WATER HARVESTING": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 2L4 14h16L12 2z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" /><line x1="6" y1="17" x2="6" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /><line x1="10" y1="17" x2="10" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /><line x1="14" y1="17" x2="14" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /><line x1="18" y1="17" x2="18" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /></svg>;
    case "AIR CONDITIONED": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="8" rx="2" stroke={c} strokeWidth="1.8" /><line x1="6" y1="17" x2="6" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /><line x1="12" y1="17" x2="12" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /><line x1="18" y1="17" x2="18" y2="21" stroke={c} strokeWidth="1.5" strokeLinecap="round" /><circle cx="12" cy="10" r="2" stroke={c} strokeWidth="1.5" /></svg>;
    case "EARTHQUAKE RESISTANT": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V10l7-7 7 7v11" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><rect x="9" y="14" width="6" height="7" stroke={c} strokeWidth="1.5" /></svg>;
    case "TIER-3 SECURITY SYSTEM": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M12 3L4 7v5c0 5.25 3.5 10.15 8 11.5C17.5 22.15 21 17.25 21 12V7l-9-4z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" /><path d="M9 12l2 2 4-4" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
    case "LARGE OPEN SPACE": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" /><rect x="13" y="3" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" /><rect x="3" y="13" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" /><rect x="13" y="13" width="8" height="8" stroke={c} strokeWidth="1.8" rx="1" /></svg>;
    case "GRAND ENTRANCE LOBBY": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V8l7-5 7 5v13" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 21v-6h4v6" stroke={c} strokeWidth="1.5" /></svg>;
    case "KID PLAY AREA": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="6" r="3" stroke={c} strokeWidth="1.8" /><path d="M9 12c0 0-2 2-2 5h10c0-3-2-5-2-5H9z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" /></svg>;
    case "EVENT SPACE & AMPHITHEATRE": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="14" rx="2" stroke={c} strokeWidth="1.8" /><line x1="3" y1="10" x2="21" y2="10" stroke={c} strokeWidth="1.3" /><line x1="3" y1="14" x2="21" y2="14" stroke={c} strokeWidth="1.3" /><line x1="8" y1="4" x2="8" y2="18" stroke={c} strokeWidth="1.3" /><line x1="16" y1="4" x2="16" y2="18" stroke={c} strokeWidth="1.3" /></svg>;
    default: return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8" /></svg>;
  }
}

// ─── Contact Form ───────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });
  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <div className="bg-[#1e1b2e] rounded-2xl p-7 flex flex-col gap-4 shadow-xl w-full">
      <div className="flex justify-center gap-1.5 mb-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="w-2 h-2 rounded-full bg-white/30 inline-block" />
        ))}
      </div>
      <h3 className="text-white text-center text-lg font-light tracking-wide">Fill the form below</h3>
      <div className="border-t border-white/10" />
      {(["name", "number", "email"] as const).map((field) => (
        <input key={field} name={field} value={form[field]} onChange={handle}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="bg-[#2a2640] text-white placeholder-gray-400 text-sm px-4 py-3 rounded-lg outline-none focus:ring-1 focus:ring-[#8b1a4a]"
        />
      ))}
      <textarea name="message" value={form.message} onChange={handle}
        placeholder="Message" rows={4}
        className="bg-[#2a2640] text-white placeholder-gray-400 text-sm px-4 py-3 rounded-lg outline-none focus:ring-1 focus:ring-[#8b1a4a] resize-none"
      />
      <button className="bg-[#8b1a4a] hover:bg-[#6b1535] text-white font-bold uppercase tracking-widest text-sm py-3 rounded-lg transition-colors mt-1 flex items-center justify-center gap-4">
        <span className="border-t border-white/30 flex-1" />SUBMIT<span className="border-t border-white/30 flex-1" />
      </button>
    </div>
  );
}

// ─── Chevron ────────────────────────────────────────────────────────────────────
function Chevron() {
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
      <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────
export default function VincitorePage() {
  const [activeTab, setActiveTab] = useState(projectTabs[0]);
  const [activeFloor, setActiveFloor] = useState(floorPlanTabs[0]);
  const [slide, setSlide] = useState(0);
  const prev = () => setSlide((s) => (s - 1 + sliderImages.length) % sliderImages.length);
  const next = () => setSlide((s) => (s + 1) % sliderImages.length);

  const stats = tabStats[activeTab];
  const floorContent = floorPlanContent[activeFloor];

  return (
    <main className="bg-white min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-72 sm:h-[450px] md:h-[600px]">
        <Image src="/image copy 94.png" alt="Vincitore – Dubai" fill className="object-cover object-center" priority />
      </div>

      {/* ══ 2. WELLNESS BANNER ═══════════════════════════════════════════════════ */}
      <section className="bg-[#1a0a10] py-16 px-6 text-center">
        <p className="text-[#c9a84c] text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Dubai · UAE
        </p>
        <h2 className="text-white text-3xl md:text-5xl font-bold tracking-widest uppercase mb-5">
          Wellness In Every Inch
        </h2>
        <div className="w-16 h-px bg-[#c9a84c] mx-auto mb-6" />
        <p className="text-white/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10">
          Experience the world&apos;s First Designer Wellness Lifestyle. GCC&apos;s First Scientifically Designed &amp; Certified
          Wellness Homes, Crafted by scientists, doctors &amp; engineers
        </p>
        <Link
          href="/contact"
          className="inline-block border border-white/50 text-white text-sm font-semibold tracking-widest uppercase px-10 py-3.5 hover:bg-white hover:text-[#1a0a10] transition-colors duration-200"
        >
          Contact Us
        </Link>
      </section>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">HOME</Link>
          <Chevron />
          <span className="font-medium uppercase tracking-wide">PAGES</span>
          <Chevron />
          <span className="text-gray-800 font-semibold uppercase tracking-wide">VINCITORE</span>
        </div>
      </div>

      {/* ══ 3. PROJECT TABS + STATS ═══════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {projectTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? "bg-[#6b1535] text-white"
                    : "text-gray-600 hover:text-[#8b1a4a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Stats cards */}
          <div className="border border-gray-200 rounded-2xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#2d2b45] rounded-xl p-8 flex flex-col items-center gap-3"
                >
                  {stat.icon}
                  <p className="text-[#c9a84c] text-base font-semibold tracking-wide">{stat.value}</p>
                  <p className="text-[#c9a84c] text-sm text-center">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 4. FLOOR PLAN TABS ════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8">Floor Plan</h2>

          {/* Floor plan tab buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {floorPlanTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFloor(tab)}
                className={`px-6 py-2.5 rounded text-sm font-semibold tracking-wide transition-colors ${
                  activeFloor === tab
                    ? "bg-[#2d2b45] text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-[#2d2b45] hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Floor plan content */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left — image */}
              <div className="relative w-full md:w-1/2 shrink-0" style={{ minHeight: 360 }}>
                <Image
                  src={floorContent.img}
                  alt={activeFloor}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Right — text */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
                <span className="text-[#c9a84c] text-xs font-bold tracking-widest uppercase mb-3">{activeFloor}</span>
                <h3 className="text-gray-900 text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                  {floorContent.title}
                </h3>
                <div className="w-10 h-0.5 bg-[#8b1a4a] mb-5" />
                <p className="text-gray-500 text-sm leading-relaxed">{floorContent.desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 5. IMAGE SLIDER + FORM ════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-stretch">
          {/* Slider */}
          <div className="relative flex-1 rounded-2xl overflow-hidden shadow-md min-h-[480px] md:min-h-[650px]">
            <Image
              src={sliderImages[slide]}
              alt={`Vincitore ${slide + 1}`}
              fill
              className="object-cover transition-all duration-500"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
            <button className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition">
              <svg width="17" height="17" fill="none" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" stroke="#333" strokeWidth="2" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white shadow transition" aria-label="Previous">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#8b1a4a]/80 hover:bg-[#8b1a4a] flex items-center justify-center text-white shadow transition" aria-label="Next">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/40 rounded-full px-3 py-1.5">
              {sliderImages.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)}
                  className={`rounded-full transition-all ${i === slide ? "w-4 h-4 bg-[#8b1a4a]" : "w-2.5 h-2.5 bg-white/50"}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
          {/* Form */}
          <div className="w-full md:w-80 shrink-0"><ContactForm /></div>
        </div>
      </section>

      {/* ══ 6. DESCRIPTION + FORM ════════════════════════════════════════════════ */}
      <section className="py-2 pb-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-10">
            <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
              Vincitore Wellness Estate: A New Era of Scientific Wellness Living
            </h2>
            <h3 className="text-gray-400 text-lg font-light mb-7">Overview of the locality</h3>
            <div className="flex gap-3 md:gap-5 items-start">
              <span className="text-[#8b1a4a] font-serif font-bold leading-none shrink-0 hidden sm:block" style={{ fontSize: 64, lineHeight: 0.85 }}>W</span>
              <p className="text-gray-600 text-base leading-relaxed">
                elcome to Vincitore Wellness Estate, the world&apos;s largest wellness residential tower — a
                groundbreaking fusion of science, luxury, and holistic living. Designed in collaboration with
                world-renowned doctors, scientists, and engineers, this iconic development redefines modern
                living through a meticulously curated ecosystem dedicated to enhancing vitality, extending
                longevity, and enriching the human experience. From the air you breathe to the light that
                surrounds you, every detail has been scientifically engineered to support your physical,
                mental, and emotional well-being. As the GCC&apos;s first scientifically designed wellness
                residences, Vincitore Wellness Estate is more than just a home — it&apos;s a transformative
                lifestyle sanctuary. Each residence is infused with wellness innovation, offering cutting-edge
                features and environments that harmonize with the rhythms of your mind, body, and soul.
                This is where luxury meets longevity, where world-class design converges with science.
              </p>
            </div>
          </div>
          <div className="w-full md:w-80 shrink-0 md:sticky md:top-24"><ContactForm /></div>
        </div>
      </section>

      {/* ══ 7. LAYOUT PLAN ══════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-10">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-bold text-gray-800">Layout Plan</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {layoutPlans.map((plan) => (
                <div key={plan.label}>
                  <p className="text-gray-800 font-bold text-center text-lg mb-4">{plan.label}</p>
                  <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50" style={{ height: 280 }}>
                    <Image
                      src={plan.img}
                      alt={`${plan.label} Floor Plan`}
                      width={500}
                      height={280}
                      className="object-contain w-full h-full"
                      sizes="50vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 8a. ROOM AMENITIES ════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-bold text-gray-800">Room Amenities</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="grid grid-cols-3 gap-5">
              {amenities.map((a) => (
                <div key={a} className="flex flex-col items-center justify-center gap-4 py-8 px-3 rounded-xl border border-gray-200 hover:border-[#8b1a4a]/30 hover:shadow-sm transition-all bg-gray-50">
                  <AmenityIcon label={a} />
                  <span className="text-[9px] font-bold tracking-widest text-gray-500 text-center leading-tight uppercase">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ 8b. MAP + FORM ═══════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Our Location</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200" style={{ height: 400 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.4!2d55.2496!3d25.1124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69e1f2f2f2f2%3A0xf2f2f2f2f2f2f2f2!2sVincitore%20Wellness%20Estate%2C%20Wadi%20Al%20Safa%203%2C%20Majan%2C%20Dubai!5e0!3m2!1sen!2sae!4v1234567890"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vincitore Wellness Estate – Wadi Al Safa 3, Majan, Dubai"
              />
            </div>
          </div>
          <div className="w-full md:w-80 shrink-0 md:sticky md:top-24"><ContactForm /></div>
        </div>
      </section>

    </main>
  );
}
