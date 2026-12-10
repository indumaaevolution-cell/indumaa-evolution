"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <main className="w-full font-sans">

      {/* ── Hero Banner ── */}
      <section className="relative w-full h-[400px] sm:h-[580px] flex items-center justify-center overflow-hidden">
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/image.png"
          alt="Contact Us"
          fill
          className="object-cover object-center"
          priority
        />
        {/* icons + title */}
        <div className="relative z-20 flex flex-col items-center gap-4 px-4">
          <div className="flex items-center gap-6 sm:gap-12">
            {/* Phone icon */}
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-white/60 flex items-center justify-center">
              <svg width="24" height="24" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16l.27.92z" />
              </svg>
            </div>
            {/* Mail icon — large center */}
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full border-2 border-white/80 flex items-center justify-center bg-white/10 backdrop-blur-sm">
              <svg width="36" height="36" fill="none" stroke="white" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
            </div>
            {/* At icon */}
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-white/60 flex items-center justify-center">
              <svg width="24" height="24" fill="none" stroke="white" strokeWidth="1.8" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" />
                <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
              </svg>
            </div>
          </div>
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-wide drop-shadow-lg text-center">
            Contact Us
          </h1>
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center pt-2 mt-1">
            <div className="w-1 h-2 bg-white/70 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── Breadcrumb ── */}
      <div className="bg-gray-50 border-b border-gray-200 py-3 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-xs text-gray-500 uppercase tracking-wider font-semibold">
          <Link href="/" className="hover:text-[#b5245a] transition-colors">Home</Link>
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-gray-400">Pages</span>
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-[#b5245a]">Contacts</span>
        </div>
      </div>

      {/* ── Info Cards ── */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Card 1 — Our Location */}
          <div className="bg-[#1e2235] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[#b5245a] font-semibold text-base">Our Location</h3>
              <div className="w-px h-5 bg-[#b5245a]/40" />
            </div>
            <div className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
              <svg className="shrink-0 mt-0.5" width="18" height="18" fill="none" stroke="#b5245a" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p>NX-ONE T3 B-708 TECHZONE IV<br />GRENO WEST NOIDA EXTENTION<br />201306 UTTAR PRADESH</p>
            </div>
          </div>

          {/* Card 2 — Patna Corporate Office */}
          <div className="bg-[#1e2235] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[#b5245a] font-semibold text-base">PATNA - Corporate Office</h3>
              <div className="w-px h-5 bg-[#b5245a]/40" />
            </div>
            <div className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
              <svg className="shrink-0 mt-0.5" width="18" height="18" fill="none" stroke="#b5245a" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p>508 HARINIWAS DAKBANGLOW<br />ROAD PATNA BIHAR - 800001</p>
            </div>
          </div>

          {/* Card 3 — Dubai */}
          <div className="bg-[#1e2235] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[#b5245a] font-semibold text-base">DUBAI</h3>
              <div className="w-px h-5 bg-[#b5245a]/40" />
            </div>
            <div className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
              <svg className="shrink-0 mt-0.5" width="18" height="18" fill="none" stroke="#b5245a" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p>DANUBE OASIS 2 OAZ-2-F23-2302<br />DUBAI SILICON OASIS DUBAI<br />UNITED ARAB EMIRATES - 113806</p>
            </div>
          </div>

          {/* Card 4 — Our Phone */}
          <div className="bg-[#1e2235] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[#b5245a] font-semibold text-base">Our Phone</h3>
              <div className="w-px h-5 bg-[#b5245a]/40" />
            </div>
            <div className="flex items-center gap-3 text-gray-300 text-sm">
              <svg className="shrink-0" width="18" height="18" fill="none" stroke="#b5245a" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16l.27.92z" />
              </svg>
              <a href="tel:+919990347428" className="hover:text-white transition-colors">+91 9990347428</a>
            </div>
          </div>

          {/* Card 5 — Our Mail */}
          <div className="bg-[#1e2235] rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[#b5245a] font-semibold text-base">Our Mail</h3>
              <div className="w-px h-5 bg-[#b5245a]/40" />
            </div>
            <div className="flex items-center gap-3 text-gray-300 text-sm">
              <svg className="shrink-0" width="18" height="18" fill="none" stroke="#b5245a" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M2 7l10 7 10-7" />
              </svg>
              <a href="mailto:info@indumaaevolution.com" className="hover:text-white transition-colors">
                info@indumaaevolution.com
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ── Form + Map ── */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-gray-800">Get In Touch</h2>
              <div className="w-12 h-0.5 bg-[#b5245a]" />
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center h-48 gap-4">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <svg width="28" height="28" fill="none" stroke="#16a34a" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-green-600 font-semibold text-lg">Message Sent Successfully!</p>
                <p className="text-gray-400 text-sm">We will get back to you soon.</p>
                <button onClick={() => setSent(false)} className="text-[#b5245a] text-sm underline mt-2">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Your Name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#b5245a] transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#b5245a] transition-colors"
                  />
                </div>
                <textarea
                  placeholder="Your Message:"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={6}
                  className="border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#b5245a] transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="bg-[#1e2235] text-white font-bold text-sm py-4 px-8 uppercase tracking-widest hover:bg-[#b5245a] transition-colors rounded-md w-full sm:w-auto"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>

          {/* Google Map */}
          <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 min-h-[420px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.4!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a8dba2c775%3A0x6b5748b4bfa63e4b!2sIndumaa%20Evolution%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Indumaa Evolution Location"
            />
          </div>

        </div>
      </section>

    </main>
  );
}
