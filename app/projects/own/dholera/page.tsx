"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const siteHighlights = [
  "Part of India's first Greenfield Smart City — Dholera Special Investment Region (DSIR)",
  "Direct connectivity via 6-lane Dholera Expressway from Ahmedabad",
  "Upcoming Dholera International Airport — operational by 2026",
  "Metro connectivity planned under Delhi-Mumbai Industrial Corridor (DMIC)",
  "RERA approved plots with clear title and immediate registry",
  "High capital appreciation potential in India's most ambitious smart city",
  "24x7 security, wide roads, and world-class civic infrastructure",
];

const projectStats = [
  { title: "920 sq km", subtitle: "Total DSIR Area", highlight: false },
  { title: "RERA", subtitle: "Approved Project", highlight: true },
  { title: "75 km", subtitle: "From Ahmedabad", highlight: false },
  { title: "Plot Sizes", subtitle: "100 Sq. Yards Onwards", highlight: false },
  { title: "Immediate", subtitle: "Registry & Mutation", highlight: false },
];

const sliderImages = [
  "/ab1.jpeg",
  "/ab4.jpeg",
  "/ab5.jpeg",
  "/own2.jpeg",
];

export default function DholeraPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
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
    <main className="bg-[#f8f5ed] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#b5245a] transition-colors font-medium">HOME</Link>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium">PROJECTS</span>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-medium">OWN PROJECTS</span>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-gray-800 font-semibold">DHOLERA</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="w-full relative bg-[#1a1a2e] overflow-hidden" style={{ minHeight: 520 }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#b5245a]/80 to-[#1a1a2e]/90 z-10" />
        <div className="relative z-20 max-w-5xl mx-auto px-6 py-20 text-center">
          <p className="text-[#f8c8d8] text-sm font-semibold tracking-widest uppercase mb-3">Own Projects</p>
          <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Dholera
          </h1>
          <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto">
            India&apos;s First Greenfield Smart City — Dholera Special Investment Region
          </p>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-14 px-4 bg-[#f5f5f0]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block bg-[#b5245a] text-white text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Project Highlights
          </span>
          <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-10">
            Invest in <strong className="font-bold">India&apos;s Future City</strong>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {projectStats.map((stat) => (
              <div
                key={stat.title}
                className={`rounded-2xl p-6 flex flex-col items-center justify-center gap-2 shadow-sm border ${
                  stat.highlight ? "bg-[#b5245a] border-[#b5245a] text-white shadow-md" : "bg-white border-gray-100"
                }`}
              >
                <span className={`text-lg font-bold ${stat.highlight ? "text-white" : "text-gray-800"}`}>
                  {stat.title}
                </span>
                <span className={`text-xs text-center leading-tight ${stat.highlight ? "text-white/80" : "text-gray-500"}`}>
                  {stat.subtitle}
                </span>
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
              background: "linear-gradient(135deg, #8b1535 0%, #b5245a 50%, #8b1535 100%)",
              boxShadow: "0 20px 60px rgba(181,36,90,0.4), 0 4px 20px rgba(0,0,0,0.2)",
            }}
          >
            <div className="text-center mb-10">
              <h3 className="text-white text-3xl font-bold tracking-wide">Site Highlights</h3>
              <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-white/40" />
            </div>
            <ul className="space-y-0">
              {siteHighlights.map((item, idx) => (
                <li
                  key={item}
                  className="group flex items-center gap-5 py-4 px-4 rounded-xl transition-all duration-200 hover:bg-white/10 cursor-default"
                  style={{ borderBottom: idx < siteHighlights.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none" }}
                >
                  <div className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                    style={{ background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.4)" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-white text-[15px] leading-relaxed font-light tracking-wide group-hover:text-white/90 transition-colors duration-200">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Slider + Contact Form */}
      <section className="px-4 pb-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative rounded-xl overflow-hidden bg-black" style={{ minHeight: 340 }}>
            <Image
              src={sliderImages[currentSlide]}
              alt={`Dholera Image ${currentSlide + 1}`}
              fill className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <button onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
              aria-label="Previous">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 rounded-full flex items-center justify-center hover:bg-black/80 transition-colors"
              aria-label="Next">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M9 18l6-6-6-6" stroke="#b5245a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {sliderImages.map((_, i) => (
                <button key={i} onClick={() => setCurrentSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentSlide ? "bg-[#b5245a]" : "bg-white/60"}`}
                  aria-label={`Slide ${i + 1}`} />
              ))}
            </div>
          </div>
          <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
        </div>
      </section>

      {/* Description + Form */}
      <section className="px-4 pb-14 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Dholera Smart City Plots</h2>
            <div className="text-gray-700 text-base leading-relaxed mb-10">
              <span className="float-left text-7xl font-bold text-[#b5245a] leading-none mr-2 mt-1" style={{ fontFamily: "Georgia, serif" }}>D</span>
              holera Special Investment Region (DSIR) is India&apos;s first planned greenfield smart city, spread over
              920 sq km in Gujarat. Developed under the Delhi-Mumbai Industrial Corridor (DMIC) project, Dholera
              is set to become a world-class manufacturing and investment hub. With an upcoming international
              airport, 6-lane expressway connectivity, metro rail, and world-class infrastructure, Dholera
              offers unmatched investment potential. Indumaa Evolution brings you RERA-approved residential
              plots in this futuristic city at today&apos;s prices — with guaranteed capital appreciation and clear
              title ownership.
            </div>
          </div>
          <div className="lg:col-span-1">
            <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="px-4 pb-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
          <div className="lg:col-span-2 rounded-xl overflow-hidden shadow-md" style={{ minHeight: 380 }}>
            <iframe
              title="Dholera Smart City Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235013.2!2d72.1!3d22.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b37f7d7d7d7%3A0xabcdef1234567890!2sDholera%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              width="100%" height="100%"
              style={{ border: 0, minHeight: 380 }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="lg:col-span-1">
            <ContactForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactForm({
  form, onChange, onSubmit,
}: {
  form: { name: string; number: string; email: string; message: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <div className="bg-[#1e1e2e] rounded-xl p-6 flex flex-col gap-4">
      <div className="flex gap-1.5 justify-center mb-1">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#b5245a]" />
        ))}
      </div>
      <h3 className="text-white text-xl font-semibold text-center">Fill the form below</h3>
      <div className="w-12 h-px bg-white/20 mx-auto" />
      <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-1">
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all" />
        <input type="tel" name="number" placeholder="Number" value={form.number} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all" />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} required
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all" />
        <textarea name="message" placeholder="Message" value={form.message} onChange={onChange} rows={4}
          className="bg-[#2a2a3e] text-white placeholder-gray-400 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#b5245a] transition-all resize-none" />
        <button type="submit"
          className="bg-[#b5245a] text-white font-bold uppercase tracking-widest py-3 rounded-lg hover:bg-[#8f1a46] transition-colors mt-1 text-sm">
          SUBMIT
        </button>
      </form>
    </div>
  );
}
