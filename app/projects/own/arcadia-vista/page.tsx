"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Data ────────────────────────────────────────────────────────────────────

const pricingCards = [
  {
    tag: "Type 01",
    type: "Luxury Villas",
    size: "1800 sqft",
    price: "₹2.79 Cr.",
    premium: false,
  },
  {
    tag: "Type 02",
    type: "Luxury Villas",
    size: "2000 sqft",
    price: "₹2.99 Cr.",
    premium: false,
  },
  {
    tag: "Premium",
    type: "Luxury Suites",
    size: "2000 sqft",
    price: "₹80 Lakh",
    premium: true,
  },
];

const interiorFinishes = [
  "Italian marble flooring in living & dining areas",
  "Premium vitrified tiles in bedrooms & kitchens",
  "Freshly painted interiors in soothing tones",
  "Large windows for ventilation and daylight",
  "RCC framework with M-25 grade concrete",
  "High-grade brick/block masonry",
  "Premium emulsion paint finish",
  "UPVC aluminium sliding windows",
  "Adequate light & power points in all rooms",
  "MCB & ELCB safety electrical systems",
  "AC points in living room & bedrooms",
  "Provision for inverter / UPS",
  "Dual water supply system",
  "Rainwater & sewage drainage systems",
  "Imported sanitary fittings (Jaguar / Kohler)",
  "Geyser provision in all bathrooms",
];

const overviewCards = [
  {
    title: "Project Overview",
    rows: [
      { label: "Total Land Area:", value: "25 Nali" },
      { label: "In Acres:", value: "1.24 Acres" },
      { label: "Total Sqft:", value: "54,000 Sqft" },
      { label: "1 Nali =", value: "2160 Sqft / 240 Sqyd" },
    ],
  },
  {
    title: "Type 1 Villa",
    rows: [
      { label: "Built-up Area:", value: "1800 Sqft" },
      { label: "Ground Coverage:", value: "900 Sqft" },
      { label: "Open Area:", value: "1260 Sqft" },
      { label: "Price:", value: "₹2.79 Cr (All Inclusive)" },
    ],
  },
  {
    title: "Type 2 Villa",
    rows: [
      { label: "Built-up Area:", value: "2000 Sqft" },
      { label: "Ground Coverage:", value: "1000 Sqft" },
      { label: "Open Area:", value: "1160 Sqft" },
      { label: "Price:", value: "₹2.99 Cr (All Inclusive)" },
    ],
  },
  {
    title: "ROI Benefits",
    rows: [
      { label: "", value: "₹1 Lakh / Month for 2 Years" },
      { label: "", value: "24 Days Complimentary Stay / Year" },
    ],
  },
];

const locationCard = {
  title: "Prime Location",
  rows: [
    "Neem Karoli Baba Ashram – 30 Min",
    "Nainital, Bhimtal, Mukteshwar – 20 Min",
    "Dol Ashram – 45 Min",
  ],
};

const amenitiesCard = {
  title: "Luxury Amenities",
  rows: [
    "SPA, Gym & Swimming Pool",
    "Clubhouse & Conference Hall",
    "Meditation Pavilion & Herbal Garden",
    "Bonfire Arena & Gazebo",
    "24x7 Power & Water Supply",
  ],
};

const roomAmenities = [
  { icon: "☕", label: "CAFETERIA COURT" },
  { icon: "⚡", label: "POWER BACKUP" },
  { icon: "🛗", label: "LIFT" },
  { icon: "🔒", label: "SECURITY" },
  { icon: "🚕", label: "SERVICE LIFT" },
  { icon: "🚗", label: "VISITOR PARKING" },
  { icon: "🏋️", label: "GYMNASIUM" },
  { icon: "🌧️", label: "RAIN WATER HARVESTING" },
  { icon: "❄️", label: "AIR CONDITIONED" },
  { icon: "🏠", label: "EARTHQUAKE RESISTANT" },
  { icon: "🛡️", label: "TIER-3 SECURITY SYSTEM" },
  { icon: "⊞", label: "LARGE OPEN SPACE" },
  { icon: "🏡", label: "GRAND ENTRANCE LOBBY" },
  { icon: "🧒", label: "KID PLAY AREA" },
  { icon: "🎪", label: "EVENT SPACE & AMPHITHEATRE" },
  { icon: "🔥", label: "FIRE FIGHTING EQUIPMENT" },
];

const sliderImages = ["/image copy 37.png", "/image copy 36.png", "/image copy 35.png"];
const layoutImages = [
  { src: "/image copy 35.png", label: "" },
  { src: "/image copy 36.png", label: "GROUND FLOOR" },
  { src: "/image copy 37.png", label: "FIRST FLOOR" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ArcadiaVistaPage() {
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });

  const prev = () => setSlide((s) => (s - 1 + sliderImages.length) % sliderImages.length);
  const next = () => setSlide((s) => (s + 1) % sliderImages.length);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    setForm({ name: "", number: "", email: "", message: "" });
  };

  return (
    <main className="bg-[#f8f5ed] min-h-screen">

      {/* ── Hero Video ── */}
      <section className="w-full bg-black flex justify-center">
        <video
          src="/arcadia.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-[65%] h-[85vh] object-cover"
        />
      </section>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#b5245a] transition-colors font-medium">HOME</Link>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium">PAGES</span>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-gray-800 font-semibold">ARCADIA VISTA</span>
        </div>
      </div>

      {/* ── Hero Info + Pricing ── */}
      <section className="bg-[#0d2d4a] px-6 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            {/* Brand bar */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[#d4a84b] font-bold text-lg tracking-widest uppercase">INDUMAA</span>
              <span className="text-white/60 text-xs">Altruistic Better</span>
              <span className="text-white/80 text-sm">Developed by Indumaa Infratech Pvt. Ltd.</span>
            </div>

            <h1 className="text-white text-5xl font-light mb-3" style={{ fontFamily: "Georgia, serif" }}>
              Arcadia Vista
            </h1>
            <p className="text-white/60 text-base mb-10 tracking-wide">Luxury Villas &amp; Suites Amidst Nature</p>

            {/* Pricing cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pricingCards.map((c) => (
                <div
                  key={c.tag}
                  className="rounded-xl border border-[#d4a84b]/60 p-5 flex flex-col gap-1"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <span className="text-[#d4a84b] text-xs font-semibold uppercase tracking-widest">{c.tag}</span>
                  <span className="text-white/80 text-sm">{c.type}</span>
                  <span className="text-white text-xl font-bold mt-1">{c.size}</span>
                  <span className="text-white text-xl font-bold">{c.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — brochure */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#d4a84b" strokeWidth="1.8" />
                <polyline points="14 2 14 8 20 8" stroke="#d4a84b" strokeWidth="1.8" />
              </svg>
            </div>
            <span className="text-white/60 text-sm">Arcadia Vista Project</span>
            <button className="w-full max-w-sm bg-[#d4a84b] text-[#0d2d4a] font-bold text-base py-4 px-8 rounded-lg hover:bg-[#c49a3a] transition-colors tracking-wide">
              View Project Brochure
            </button>
          </div>
        </div>
      </section>

      {/* ── Floor Plan + Interior Finishes ── */}
      <section className="bg-[#f0f4f8] px-6 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Floor plan card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center gap-5">
            <h3 className="text-[#0d2d4a] text-lg font-semibold">Main Building – Second Floor</h3>
            <div className="relative w-full rounded-xl overflow-hidden" style={{ height: 260 }}>
              <Image src="/image copy 34.png" alt="Floor Plan" fill className="object-cover" sizes="50vw" />
            </div>
            <div className="bg-[#0d2d4a] text-white text-sm font-medium px-6 py-2 rounded-full">
              Luxury Studio Apartment
            </div>
          </div>

          {/* Interior finishes card */}
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex justify-center mb-4">
              <span className="bg-[#0d2d4a] text-white text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full">
                PROJECT HIGHLIGHT
              </span>
            </div>
            <h3 className="text-[#0d2d4a] text-2xl font-bold mb-6">Interior Construction &amp; Finishes</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {interiorFinishes.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
                    <path d="M20 6L9 17l-5-5" stroke="#d4a84b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-gray-700 text-xs leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Overview Cards ── */}
      <section className="bg-white px-6 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
          {overviewCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl p-7 border border-gray-200 shadow-sm"
              style={{ background: "#f8f5ed" }}
            >
              <h4 className="text-gray-900 text-lg font-semibold text-center mb-5">{card.title}</h4>
              {card.rows.map((row, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center py-2.5">
                    {row.label ? (
                      <>
                        <span className="text-gray-600 text-sm">{row.label}</span>
                        <span className="text-gray-900 font-semibold text-sm">{row.value}</span>
                      </>
                    ) : (
                      <span className="text-gray-900 text-sm w-full text-center">{row.value}</span>
                    )}
                  </div>
                  {i < card.rows.length - 1 && (
                    <div className="border-b border-dashed border-gray-300" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── Location + Luxury Amenities ── */}
      <section className="bg-white px-6 pb-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Prime Location */}
          <div className="rounded-2xl p-7 border border-gray-200 shadow-sm" style={{ background: "#f8f5ed" }}>
            <h4 className="text-gray-900 text-lg font-semibold text-center mb-5">{locationCard.title}</h4>
            {locationCard.rows.map((row, i) => (
              <div key={row}>
                <p className="text-gray-900 text-sm text-center py-2.5">{row}</p>
                {i < locationCard.rows.length - 1 && (
                  <div className="border-b border-dashed border-gray-300" />
                )}
              </div>
            ))}
          </div>

          {/* Luxury Amenities */}
          <div className="rounded-2xl p-7 border border-gray-200 shadow-sm" style={{ background: "#f8f5ed" }}>
            <h4 className="text-gray-900 text-lg font-semibold text-center mb-5">{amenitiesCard.title}</h4>
            {amenitiesCard.rows.map((row, i) => (
              <div key={row}>
                <p className="text-gray-900 text-sm text-center py-2.5">{row}</p>
                {i < amenitiesCard.rows.length - 1 && (
                  <div className="border-b border-dashed border-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Image Slider + Contact Form ── */}
      <section className="bg-[#f0f4f8] px-6 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Slider */}
          <div className="relative rounded-2xl overflow-hidden bg-black" style={{ minHeight: 520 }}>
            <Image
              src={sliderImages[slide]}
              alt={`Arcadia Vista ${slide + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Lightbox btn */}
            <button
              onClick={() => setLightbox(true)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" stroke="#333" strokeWidth="2" />
                <path d="M16.5 16.5L21 21" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {/* Prev */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {/* Next */}
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {sliderImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === slide ? "bg-[#b5245a]" : "bg-white/60"}`}
                />
              ))}
            </div>
          </div>

          {/* Form */}
          <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <Image src={sliderImages[slide]} alt="Arcadia Vista" width={1200} height={800} className="w-full h-auto rounded-xl" />
            <button
              onClick={() => setLightbox(false)}
              className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ── Description + Layout Plan ── */}
      <section className="bg-white px-6 py-14">
        <div className="max-w-5xl mx-auto border border-gray-200 rounded-2xl p-10 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-800 mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Arcadia Vista – Ultra Luxury in the Hills
          </h2>
          <div className="text-gray-700 text-base leading-relaxed mb-10">
            <span
              className="float-left text-7xl font-bold text-[#b5245a] leading-none mr-3 mt-1"
              style={{ fontFamily: "Georgia, serif" }}
            >
              A
            </span>
            rcadia Vista brings you an exclusive collection of luxury villas in Uttarakhand, located in the
            breathtaking surroundings of Padampuri on Mukteshwar Road. Designed for those who seek peace,
            classiness, and a premium mountain lifestyle, Arcadia Vista offers the perfect fusion of modern
            comfort and the natural charm of the Himalayas. Surrounded by clean forests, panoramic Himalayan
            hills, and refreshing mountain air, these villas redefine what it means to live in the mountains.
            Whether you&apos;re looking for a vacation home, a retirement retreat, or a high-value investment
            property, Arcadia Vista promises unmatched luxury and long-term value.
          </div>

          {/* Layout Plan */}
          <h3 className="text-2xl font-semibold text-gray-800 text-center mb-8">Layout Plan</h3>
          <div className="grid grid-cols-3 gap-5">
            {layoutImages.map((img, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="relative w-full rounded-xl overflow-hidden shadow-md" style={{ aspectRatio: "4/3" }}>
                  <Image src={img.src} alt={img.label || `Layout ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" sizes="33vw" />
                </div>
                {img.label && (
                  <span className="text-xs font-bold tracking-widest text-gray-500 uppercase">{img.label}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Room Amenities ── */}
      <section className="bg-white px-6 pb-14">
        <div className="max-w-5xl mx-auto border border-gray-200 rounded-2xl p-10 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "Georgia, serif" }}>
              Room Amenities
            </h2>
            <div className="w-10 h-0.5 bg-[#b5245a]" />
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
            {roomAmenities.map((a) => (
              <div
                key={a.label}
                className="bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-3 py-7 px-4 hover:bg-pink-50 hover:border-[#b5245a]/30 border border-transparent transition-all duration-200 cursor-default"
              >
                <span className="text-3xl" role="img" aria-label={a.label}>{a.icon}</span>
                <span className="text-[#b5245a] text-[11px] font-bold tracking-widest text-center uppercase leading-tight">
                  {a.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="bg-white px-6 pb-16">
        <div className="max-w-5xl mx-auto border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <iframe
            title="Arcadia Vista Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14012.5!2d79.63!3d29.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a09e3b1234abcd%3A0xabcdef1234567890!2sMukteshwar%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

    </main>
  );
}

// ─── Shared Contact Form ───────────────────────────────────────────────────────

function ContactForm({
  form,
  onChange,
  onSubmit,
}: {
  form: { name: string; number: string; email: string; message: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="bg-[#1e1e2e] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex gap-1.5 justify-center mb-1">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#b5245a]" />
        ))}
      </div>
      <h3 className="text-white text-xl font-semibold text-center">Fill the form below</h3>
      <div className="w-12 h-px bg-white/20 mx-auto" />
      <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-1">
        <input
          type="text" name="name" placeholder="Name" value={form.name} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all"
        />
        <input
          type="tel" name="number" placeholder="Number" value={form.number} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all"
        />
        <input
          type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all"
        />
        <textarea
          name="message" placeholder="Message" value={form.message} onChange={onChange} rows={4}
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all resize-none"
        />
        <button
          type="submit"
          className="bg-[#b5245a] text-white font-bold uppercase tracking-widest py-3 rounded-lg hover:bg-[#8f1a46] transition-colors mt-1 text-sm"
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
}
