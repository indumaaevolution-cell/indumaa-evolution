"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const siteHighlights = [
  "Gated community with 24x7 surveillance and round-the-clock security",
  "Wide 40ft roads enhancing accessibility and aesthetics",
  "Complete sewage facilities with reliable government electricity supply",
  "Lush green zones and landscaped roads for a serene living experience",
  "Vibrant community with clubhouse, park, and children's play area",
  "100ft wide lake with peaceful walking paths of 25ft",
  "Well-planned green spaces ideal for morning and evening walks",
];

const projectStats = [
  { title: "Immediate", subtitle: "Registry & Mutation", highlight: false },
  { title: "Free Hold", subtitle: "Farm Lands", highlight: false },
  { title: "3.1 KMs", subtitle: "From Noida International Airport", highlight: true },
  { title: "Plot Sizes", subtitle: "150 Sq. Yards Onwards", highlight: false },
  { title: "2 KM", subtitle: "From Metro Station", highlight: false },
];

const sliderImages = [
  "/ab1.jpeg",
  "/ab4.jpeg",
  "/ab5.jpeg",
  "/own2.jpeg",
];

const layoutImages = [
  { src: "/image copy 31.png", alt: "MVF Location Map" },
  { src: "/image copy 32.png", alt: "MVF 3D Layout Plan" },
  { src: "/image copy 33.png", alt: "MVF Layout Plan" },
];

export default function MVFPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [form, setForm] = useState({ name: "", number: "", email: "", message: "" });

  const prevSlide = () => setCurrentSlide((p) => (p - 1 + sliderImages.length) % sliderImages.length);
  const nextSlide = () => setCurrentSlide((p) => (p + 1) % sliderImages.length);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! We will contact you soon.");
    setForm({ name: "", number: "", email: "", message: "" });
  };

  return (
    <main className="bg-[#f5f5f0] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#b5245a] transition-colors font-medium">HOME</Link>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" className="text-[#b5245a]">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium">PAGES</span>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" className="text-[#b5245a]">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-gray-800 font-semibold">MVF</span>
        </div>
      </div>

      {/* Hero Video */}
      <section className="w-full bg-black">
        <video
          src="/mvf-vid.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full max-h-[70vh] object-cover"
        />
      </section>

      {/* Project Highlights */}
      <section className="py-14 px-4 bg-[#f5f5f0]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#2d6a4f] text-white text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Project Highlights
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-10">
            Total Project Area – <strong className="font-bold">30 Acres</strong>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {projectStats.map((stat) => (
              <div
                key={stat.title}
                className={`rounded-2xl p-6 flex flex-col items-center justify-center gap-2 shadow-sm border ${
                  stat.highlight
                    ? "bg-white border-gray-200 shadow-md"
                    : "bg-white border-gray-100"
                }`}
              >
                <span
                  className={`text-lg font-bold ${
                    stat.highlight ? "text-[#2d6a4f]" : "text-gray-800"
                  }`}
                >
                  {stat.title}
                </span>
                <span className="text-xs text-gray-500 text-center leading-tight">{stat.subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Site Highlights */}
      <section className="px-4 pb-14">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl px-8 md:px-20 py-12"
            style={{
              background: "linear-gradient(135deg, #1e5c3a 0%, #2d6a4f 50%, #245c43 100%)",
              boxShadow: "0 20px 60px rgba(45,106,79,0.4), 0 4px 20px rgba(0,0,0,0.2)",
            }}
          >
            {/* Title */}
            <div className="text-center mb-10">
              <h3 className="text-white text-3xl font-bold tracking-wide">Site Highlights</h3>
              <div className="mt-3 mx-auto w-16 h-1 rounded-full" style={{ background: "#d4a84b" }} />
            </div>

            {/* Items */}
            <ul className="space-y-0">
              {siteHighlights.map((item, idx) => (
                <li
                  key={item}
                  className="group flex items-center gap-5 py-4 px-4 rounded-xl transition-all duration-200 hover:bg-white/10 cursor-default"
                  style={{
                    borderBottom: idx < siteHighlights.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
                  }}
                >
                  {/* Check icon circle */}
                  <div
                    className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                    style={{ background: "rgba(212,168,75,0.18)", border: "1.5px solid #d4a84b" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="#d4a84b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  {/* Text */}
                  <span className="text-white text-[15px] leading-relaxed font-light tracking-wide group-hover:text-[#f0e6c8] transition-colors duration-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="px-4 pb-14 bg-[#f5f5f0]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block bg-[#2d6a4f] text-white text-sm font-semibold px-5 py-2 rounded-full mb-4">
              Gallery
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Project Site Photos</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: "/mvf2.jpeg", alt: "MVF Plot Boundary" },
              { src: "/image copy 29.png", alt: "AGF MVF Gate" },
              { src: "/image copy 30.png", alt: "MVF Aerial View" },
              { src: "/mvf2.jpeg", alt: "MVF Site" },
            ].map((img) => (
              <div key={img.alt} className="relative aspect-square rounded-xl overflow-hidden shadow-md bg-gray-200 group cursor-pointer">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Slider + Contact Form */}
      <section className="px-4 pb-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Image Slider */}
          <div className="relative rounded-xl overflow-hidden bg-black" style={{ minHeight: 340 }}>
            <Image
              src={sliderImages[currentSlide]}
              alt={`MVF Site Image ${currentSlide + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            {/* Magnify button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
              aria-label="Zoom image"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" stroke="#333" strokeWidth="2" />
                <path d="M16.5 16.5L21 21" stroke="#333" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            {/* Prev */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
              aria-label="Previous"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Next */}
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
              aria-label="Next"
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
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === currentSlide ? "bg-[#b5245a]" : "bg-white/60"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={sliderImages[currentSlide]}
              alt="MVF Site"
              width={1200}
              height={800}
              className="w-full h-auto rounded-xl object-contain"
            />
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                <path d="M18 6L6 18M6 6l12 12" stroke="#333" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* MVF Description + Layout + Form */}
      <section className="px-4 pb-14 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
          {/* Left: Description + Layout */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">MVF Plots</h2>
            <div className="text-gray-700 text-base leading-relaxed mb-10">
              <span
                className="float-left text-7xl font-bold text-[#b5245a] leading-none mr-2 mt-1"
                style={{ fontFamily: "Georgia, serif" }}
              >
                M
              </span>
              VF Plots is a plotted residential development (plots project) offering land parcels for purchase in a
              fast-growing location near Bagpur, Solra, District - Palwal, Haryana. The project is positioned for
              buyers who wish to build their own home or use the land as an investment alternative, preferring
              flexibility over ready-made apartments. The project is located in Bagpur Khurd, Haryana, which is
              witnessing rapid infrastructural development. Good road connectivity to major highways / expressways /
              ring roads ensures commutes to Bagpur Khurd, industrial, or IT areas are reasonably convenient.
              Proximity to social infrastructure: schools, hospitals, markets, public transport, etc., is either
              existing or planned.
            </div>

            {/* Layout Images */}
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-6">Layout</h3>
            <div className="grid grid-cols-3 gap-4">
              {layoutImages.map((img) => (
                <div key={img.alt} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md bg-gray-100">
                  <Image src={img.src} alt={img.alt} fill className="object-cover hover:scale-105 transition-transform duration-300" sizes="(max-width: 1024px) 33vw, 20vw" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-1">
            <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="px-4 pb-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
          {/* Map */}
          <div className="lg:col-span-2 rounded-xl overflow-hidden shadow-md" style={{ minHeight: 380 }}>
            <iframe
              title="MVF Plots Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55944.84127278698!2d77.37!3d28.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cbf2a5e1b1b1b%3A0x1234567890abcdef!2sBagpur%20Khurd%2C%20Haryana!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 380 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Form */}
          <div className="lg:col-span-1">
            <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
          </div>
        </div>
      </section>
    </main>
  );
}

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
    <div className="bg-[#1e1e2e] rounded-xl p-6 flex flex-col gap-4">
      {/* Decorative dots */}
      <div className="flex gap-1.5 justify-center mb-1">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#b5245a]" />
        ))}
      </div>
      <h3 className="text-white text-xl font-semibold text-center">Fill the form below</h3>
      <div className="w-12 h-px bg-white/20 mx-auto" />

      <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-1">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={onChange}
          required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all"
        />
        <input
          type="tel"
          name="number"
          placeholder="Number"
          value={form.number}
          onChange={onChange}
          required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all"
        />
        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={onChange}
          rows={4}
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
