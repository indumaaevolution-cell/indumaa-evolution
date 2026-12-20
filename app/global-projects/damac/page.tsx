"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Slider images ─────────────────────────────────────────────────────────────
const sliderImages = [
  "/image copy 99.png",
  "/image copy 100.png",
  "/image copy 101.png",
];

// ─── Destinations ──────────────────────────────────────────────────────────────
const destinations = [
  {
    name: "Bahamas",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 8C16 8 12 12 12 20c0 4 2 7 5 9l3-4-3-4 4-3-1-5 3-5h-3z" fill="white" opacity="0.8" />
        <path d="M22 8l-2 5 3 5-4 3 3 4c3-2 6-5 6-10 0-4-2-7-6-7z" fill="white" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: "Tahiti",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 10c-2 0-4 1-5 3-1-1-3-1-4 0-2 1-2 4 0 5h18c2-1 2-4 0-5-1-1-3-1-4 0-1-2-3-3-5-3z" fill="white" opacity="0.8" />
        <path d="M14 18v8M20 16v10M26 18v8" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: "Bermuda",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="14" cy="20" r="7" fill="none" stroke="white" strokeWidth="1.8" opacity="0.8" />
        <circle cx="26" cy="20" r="7" fill="none" stroke="white" strokeWidth="1.8" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: "Barbados",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 8v24M12 14l16 12M28 14L12 26" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
      </svg>
    ),
  },
  {
    name: "Cuba",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 8c0 0-8 6-8 14 0 4 3.5 8 8 8s8-4 8-8c0-8-8-14-8-14z" fill="none" stroke="white" strokeWidth="1.8" opacity="0.8" />
        <line x1="20" y1="12" x2="20" y2="30" stroke="white" strokeWidth="1.5" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: "Antigua",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 10c0 0 6 4 8 10H12c2-6 8-10 8-10z" fill="none" stroke="white" strokeWidth="1.8" opacity="0.8" />
        <path d="M14 20c0 4 2.7 8 6 8s6-4 6-8" fill="none" stroke="white" strokeWidth="1.8" opacity="0.6" />
      </svg>
    ),
  },
];

// ─── Pillar icons ──────────────────────────────────────────────────────────────
const pillars = [
  { icon: "🌿", label: "Nature" },
  { icon: "🧘", label: "Wellness" },
  { icon: "🌊", label: "Adventure" },
  { icon: "☀️", label: "Social" },
  { icon: "🤸", label: "Cultural" },
];

// ─── Eco sections ─────────────────────────────────────────────────────────────
const ecoSections = [
  {
    bg: "bg-[#7a8c5c]",
    title: "NATURE-BASED\nECO LIVING",
    desc: "Breathe in serenity as nature surrounds you, from green spaces and tranquil waters to solar parks and whispering waterfalls.",
    cards: [
      { title: "Tranquil Lake & Eco Park", items: ["Zen garden", "Verdant waters", "Horizon trail"] },
      { title: "Whispering Waterfall", items: ["Hidden restaurant", "Mystic falls", "Opal yoga"] },
      { title: "Solar Link Park", items: ["Solar charging station", "Solar park", "E-scooter bikes & lanes"] },
      { title: "Botanic Garden", items: ["Butterflies nest", "Bird watching", "Orchard field"] },
    ],
    cardBg: "bg-[#5c6e3c]",
  },
  {
    bg: "bg-[#7b7ec4]",
    title: "ADVENTURE\nECO LIVING",
    desc: "Breathe in serenity as nature surrounds you, from green spaces and tranquil waters to solar parks and whispering waterfalls.",
    cards: [
      { title: "Sky Woods Adventure", items: ["Treehouse park", "Canopy walk", "Zipline park"] },
      { title: "Eco Explorers Land", items: ["Eco-education", "Wild park", "Observation deck"] },
      { title: "Nature's Journey", items: ["BBQ in the cave", "Dining in nature", "Breakfast in the tent"] },
      { title: "", items: [] },
    ],
    cardBg: "bg-[#5a5da0]",
  },
  {
    bg: "bg-[#e07840]",
    title: "SOCIAL ECO\nLIVING",
    desc: "Work, unwind, and connect in eco lodges, AI-integrated pods, and co-working spaces where community thrives in harmony.",
    cards: [
      { title: "Eco Smart Co-Working", items: ["Trading garden", "Eco business portals", "AI integrated"] },
      { title: "Eco Lodge Hospitality", items: ["Organic pool", "Farm to table", "Eco friendly design"] },
      { title: "Nature's Venture", items: ["BBQ in the cave", "Dining in nature", "Breakfast in the tent"] },
      { title: "Eco hub indoor clubhouse", items: ["Indoor leisure", "Relaxation", "Fitness & wellness centre"] },
    ],
    cardBg: "bg-[#c05e28]",
  },
  {
    bg: "bg-[#3fa8a0]",
    title: "CULTURAL ECO\nLIVING",
    desc: "Immerse in art, performance, and learning across domes, galleries, and gardens that celebrate creativity and connection.",
    cards: [
      { title: "Garden of Insight", items: ["Museum library", "Art & sculpture", "Study garden"] },
      { title: "The Cultural Square", items: ["Controlled climate dome", "Performance stage", "Food marke"] },
      { title: "", items: [] },
      { title: "", items: [] },
    ],
    cardBg: "bg-[#2a8880]",
  },
];

// ─── Layout plans ─────────────────────────────────────────────────────────────
const layoutPlans = [
  { label: "4 bed townhouse", img: "/image copy 16.png" },
  { label: "5 bed townhouse", img: "/image copy 16.png" },
];

// ─── Amenities ────────────────────────────────────────────────────────────────
const amenities = [
  "CAFETERIA COURT", "POWER BACKUP", "LIFT",
  "SECURITY", "SERVICE LIFT", "VISITOR PARKING",
  "GYMNASIUM", "RAIN WATER HARVESTING", "AIR CONDITIONED",
  "EARTHQUAKE RESISTANT", "TIER-3 SECURITY SYSTEM", "LARGE OPEN SPACE",
  "GRAND ENTRANCE LOBBY", "KID PLAY AREA", "EVENT SPACE & AMPHITHEATRE",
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
    case "EVENT SPACE & AMPHITHEATRE": return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="14" rx="2" stroke={c} strokeWidth="1.8" /><line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.3" stroke={c} /><line x1="3" y1="14" x2="21" y2="14" strokeWidth="1.3" stroke={c} /><line x1="8" y1="4" x2="8" y2="18" strokeWidth="1.3" stroke={c} /><line x1="16" y1="4" x2="16" y2="18" strokeWidth="1.3" stroke={c} /></svg>;
    default: return <svg width={s} height={s} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.8" /></svg>;
  }
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });
  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <div className="bg-[#1e1b2e] rounded-2xl p-7 flex flex-col gap-4 shadow-xl w-full">
      <div className="flex justify-center gap-1.5 mb-1">
        {[...Array(5)].map((_, i) => <span key={i} className="w-2 h-2 rounded-full bg-white/30 inline-block" />)}
      </div>
      <h3 className="text-white text-center text-lg font-light tracking-wide">Fill the form below</h3>
      <div className="border-t border-white/10" />
      {(["name", "number", "email"] as const).map((field) => (
        <input key={field} name={field} value={form[field]} onChange={handle}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="bg-[#2a2640] text-white placeholder-gray-400 text-sm px-4 py-3 rounded-lg outline-none focus:ring-1 focus:ring-[#8b1a4a]"
        />
      ))}
      <textarea name="message" value={form.message} onChange={handle} placeholder="Message" rows={4}
        className="bg-[#2a2640] text-white placeholder-gray-400 text-sm px-4 py-3 rounded-lg outline-none focus:ring-1 focus:ring-[#8b1a4a] resize-none"
      />
      <button className="bg-[#8b1a4a] hover:bg-[#6b1535] text-white font-bold uppercase tracking-widest text-sm py-3 rounded-lg transition-colors mt-1 flex items-center justify-center gap-4">
        <span className="border-t border-white/30 flex-1" />SUBMIT<span className="border-t border-white/30 flex-1" />
      </button>
    </div>
  );
}

// ─── Chevron ──────────────────────────────────────────────────────────────────
function Chevron() {
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
      <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DamacPage() {
  const [slide, setSlide] = useState(0);
  const prev = () => setSlide((s) => (s - 1 + sliderImages.length) % sliderImages.length);
  const next = () => setSlide((s) => (s + 1) % sliderImages.length);

  return (
    <main className="bg-white min-h-screen">

      {/* ══ 1. HERO ══════════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden h-72 sm:h-[450px] md:h-[600px]">
        <Image src="/image copy 99.png" alt="DAMAC Islands – Dubai" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
      </div>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-sm text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">HOME</Link>
          <Chevron />
          <span className="font-medium uppercase tracking-wide">PAGES</span>
          <Chevron />
          <span className="text-gray-800 font-semibold uppercase tracking-wide">DAMAC</span>
        </div>
      </div>

      {/* ══ 2. PRICING BANNER ════════════════════════════════════════════════════ */}
      <section className="bg-gradient-to-r from-[#5a0a28] via-[#2d1030] to-[#0a0a1a] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          {/* Left: pricing info */}
          <div className="flex flex-col gap-7 min-w-[220px]">
            {[
              { label: "Starting from", value: "INR 6.6 Crores*" },
              { label: "Payment plan", value: "75/25" },
              { label: "Project handover", value: "June, 2030" },
            ].map((item) => (
              <div key={item.label} className="text-center md:text-left">
                <p className="text-[#c9a84c] text-lg font-light mb-1">{item.label}</p>
                <p className="text-white/80 text-sm tracking-wide">{item.value}</p>
              </div>
            ))}
          </div>
          {/* Divider */}
          <div className="hidden md:block w-px bg-white/20 self-stretch" />
          {/* Right: tagline */}
          <div className="flex-1">
            <h2 className="text-[#c9a84c] text-2xl md:text-3xl font-bold uppercase tracking-widest mb-5">
              Where Every Day Feels Like An Escape
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              The next chapter of paradise unfolds with DAMAC Islands-2. Inspired by eight tropical
              destinations, this beautiful community brings together design, nature, and life in
              perfect harmony.
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              Here, every home and pathway is shaped by the rhythm of the islands, blending luxury
              with sustainability. DAMAC Islands-2 redefines island life through spaces that heal,
              inspire, and connect.
            </p>
          </div>
        </div>
      </section>

      {/* ══ 3. EIGHT DESTINATIONS ════════════════════════════════════════════════ */}
      <section className="bg-[#2d2b45] py-16 px-6 text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-white text-2xl md:text-3xl font-bold uppercase tracking-widest mb-12">
            Eight Destinations, One Seamless Paradise
          </h2>
          <div className="flex flex-wrap justify-center gap-10 mb-10">
            {destinations.map((d) => (
              <div key={d.name} className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 flex items-center justify-center">{d.icon}</div>
                <span className="text-white/80 text-xs tracking-widest uppercase">{d.name}</span>
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-3xl mx-auto">
            From the rhythm of Bahamas to the serenity of Tahiti, from the tropical vibrancy of Barbados to the
            mystique of Mauritius, DAMAC Islands-2 brings together the world&apos;s most captivating island landscapes
            in one extraordinary community. This is where island dreams come alive, inviting you to live the island
            state of mind, every single day.
          </p>
        </div>
      </section>

      {/* ══ 4. LIVE THE ISLAND STATE OF MIND ════════════════════════════════════ */}
      <section className="relative overflow-hidden py-14 px-6 bg-gradient-to-r from-[#a8d8ea] via-[#c8e6f0] to-[#e0f4ff]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center">
          <div className="flex-1">
            <h2 className="text-[#1a3a5c] text-3xl md:text-4xl font-bold uppercase leading-tight mb-5">
              Live The Island<br />State Of Mind
            </h2>
            <p className="text-[#1a3a5c]/80 text-sm leading-relaxed mb-6 max-w-md">
              At DAMAC Islands 2, over 45 amenities flow through the five pillars of life, Nature, Wellness,
              Adventure, Social, and Cultural. From tranquil lakes and healing pools to sky ziplines, eco-lodges,
              and cultural domes, every space is designed to nurture both soul and spirit. This is island living
              redefined, harmonious, inspired, and alive.
            </p>
            <div className="flex gap-5 mb-7">
              {pillars.map((p) => (
                <div key={p.label} className="flex flex-col items-center gap-1">
                  <span className="text-2xl">{p.icon}</span>
                </div>
              ))}
            </div>
            <Link href="/contact"
              className="inline-block border border-[#1a3a5c] text-[#1a3a5c] text-sm font-semibold px-8 py-3 rounded-full hover:bg-[#1a3a5c] hover:text-white transition-colors"
            >
              ENQUIRE NOW
            </Link>
          </div>
          <div className="w-full md:w-80 shrink-0 relative rounded-2xl overflow-hidden shadow-xl" style={{ height: 300 }}>
            <Image src="/image copy 6.png" alt="Island Living" fill className="object-cover" sizes="320px" />
          </div>
        </div>
      </section>

      {/* ══ 5-8. ECO LIVING SECTIONS ══════════════════════════════════════════════ */}
      {ecoSections.map((sec, idx) => (
        <section key={idx} className={`${sec.bg} py-16 px-6`}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-start">
            {/* Left text */}
            <div className="md:w-72 shrink-0">
              <h2 className="text-white text-2xl md:text-3xl font-bold uppercase leading-tight mb-4 whitespace-pre-line">
                {sec.title}
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">{sec.desc}</p>
            </div>
            {/* Right cards grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sec.cards.map((card, ci) =>
                card.title ? (
                  <div key={ci} className={`${sec.cardBg} rounded-xl p-5`}>
                    <p className="text-white font-semibold text-sm mb-3">{card.title}</p>
                    {card.items.map((item) => (
                      <p key={item} className="text-white/70 text-xs text-center leading-relaxed">{item}</p>
                    ))}
                  </div>
                ) : (
                  <div key={ci} />
                )
              )}
            </div>
          </div>
        </section>
      ))}

      {/* ══ 9. IMAGE SLIDER + FORM ════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-stretch">
          {/* Slider */}
          <div className="relative flex-1 rounded-2xl overflow-hidden shadow-md min-h-[280px] md:min-h-[360px]">
            <Image src={sliderImages[slide]} alt={`DAMAC ${slide + 1}`} fill
              className="object-cover transition-all duration-500" sizes="(max-width: 768px) 100vw, 60vw"
            />
            <button onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white shadow transition"
              aria-label="Previous">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#8b1a4a]/80 hover:bg-[#8b1a4a] flex items-center justify-center text-white shadow transition"
              aria-label="Next">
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
          <div className="w-full md:w-80 shrink-0"><ContactForm /></div>
        </div>
      </section>

      {/* ══ 10. DESCRIPTION + LAYOUT PLAN ════════════════════════════════════════ */}
      <section className="py-2 pb-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-10">
            <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
              Damac Islands 2: Where Island Dreams Meet Dubai Luxury
            </h2>
            <h3 className="text-gray-400 text-lg font-light mb-7">Overview of the locality</h3>
            <div className="flex gap-3 md:gap-5 items-start mb-10">
              <span className="text-[#8b1a4a] font-serif font-bold leading-none shrink-0 hidden sm:block" style={{ fontSize: 64, lineHeight: 0.85 }}>I</span>
              <p className="text-gray-600 text-base leading-relaxed">
                ntroducing the island-inspired living at the master community of Damac Islands in Dubai,
                exuding world-class low-rise affluent waterfront homes. Launching the one-of-its-kind property,
                where each residence will surpass all the limits and set latest definition to the refined homes.
                Incorporating invigorating welcome to the melodious, relaxed and dynamic interiors, here every
                home reflects the natural beauty of the locale including flowing waterways and the blooming
                nature. Adorned with high-end lifestyle amenities and additional sites, your neighbourhood is a
                paradise, fostering modern way of living.
              </p>
            </div>

            {/* Layout Plan */}
            <div className="border-t border-gray-100 pt-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-800">Layout Plan</h3>
                <div className="w-10 h-0.5 bg-[#8b1a4a]" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {layoutPlans.map((plan) => (
                  <div key={plan.label}>
                    <p className="text-gray-800 font-bold text-center text-lg mb-4">{plan.label}</p>
                    <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50" style={{ height: 300 }}>
                      <Image src={plan.img} alt={plan.label} width={500} height={300}
                        className="object-contain w-full h-full" sizes="50vw"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 11a. ROOM AMENITIES ══════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-gray-50">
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

      {/* ══ 11b. MAP + FORM ══════════════════════════════════════════════════════ */}
      <section className="py-14 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Our Location</h2>
              <div className="w-10 h-0.5 bg-[#8b1a4a]" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200" style={{ height: 400 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3615.2!2d55.1612!3d25.0657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b2e2e2e2e2e%3A0xe2e2e2e2e2e2e2e2!2sDamac%20Islands%2C%2027FW%2B6C%2C%20Al%20Yalayis%201%2C%20Dubai%2C%20UAE!5e0!3m2!1sen!2sae!4v1234567890"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DAMAC Islands – Al Yalayis 1, Dubai, UAE"
              />
            </div>
          </div>
          <div className="w-full md:w-80 shrink-0 md:sticky md:top-24"><ContactForm /></div>
        </div>
      </section>

    </main>
  );
}
