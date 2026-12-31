"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ScheduleMeetingPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    purpose: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.firstName && form.email && form.phone) {
      setSent(true);
      setForm({ firstName: "", lastName: "", email: "", phone: "", purpose: "", message: "" });
    }
  }

  return (
    <main className="w-full font-sans">

      {/* ── Hero Banner ── */}
      <section className="relative w-full h-[400px] sm:h-[580px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <Image
          src="/image copy 135.png"
          alt="Schedule Meeting"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="relative z-20 flex flex-col items-center gap-4">
          <h1
            className="text-white text-4xl md:text-5xl font-light tracking-wide drop-shadow-lg"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Meeting
          </h1>
          <div className="w-16 h-px bg-white/40" />
          {/* scroll indicator */}
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2 mt-3">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── Breadcrumb ── */}
      <div className="bg-white border-b border-gray-100 py-3 px-6 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-xs text-gray-500 uppercase tracking-wider font-semibold">
          <Link href="/" className="hover:text-[#b5245a] transition-colors">Home</Link>
          <svg width="12" height="12" fill="none" stroke="#b5245a" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-gray-400">Pages</span>
          <svg width="12" height="12" fill="none" stroke="#b5245a" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span className="text-[#b5245a]">Meeting</span>
        </div>
      </div>

      {/* ── Main Section ── */}
      <section className="bg-[#f8f5ed] py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left — Founder image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl" style={{ minHeight: 520 }}>
            <Image
              src="/ceo3 copy.png"
              alt="Schedule a Meeting"
              fill
              className="object-cover object-top"
            />
          </div>

          {/* Right — Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-8 py-10">
            <div className="mb-8">
              <h2 className="text-[#1a1a2e] text-2xl sm:text-3xl font-bold mb-1"
                style={{ fontFamily: "var(--font-playfair)" }}>
                Schedule a Meeting
              </h2>
              <div className="w-10 h-0.5 bg-[#b5245a] mt-2 mb-2" />
              <p className="text-gray-400 text-sm">We would love to connect with you!</p>
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center h-48 gap-4">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <svg width="28" height="28" fill="none" stroke="#16a34a" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-green-600 font-semibold text-lg">Message Sent Successfully!</p>
                <p className="text-gray-400 text-sm">We will get back to you shortly.</p>
                <button onClick={() => setSent(false)} className="text-[#b5245a] text-sm underline mt-2">
                  Schedule another meeting
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* First + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="border-b border-gray-200 pb-1 focus-within:border-[#b5245a] transition-colors">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      required
                      className="w-full text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent py-1"
                    />
                  </div>
                  <div className="border-b border-gray-200 pb-1 focus-within:border-[#b5245a] transition-colors">
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent py-1"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="border-b border-gray-200 pb-1 focus-within:border-[#b5245a] transition-colors">
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent py-1"
                  />
                </div>

                {/* Phone */}
                <div className="border-b border-gray-200 pb-1 focus-within:border-[#b5245a] transition-colors">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                    className="w-full text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent py-1"
                  />
                </div>

                {/* Purpose / Regards */}
                <div className="bg-[#f8f5ed] rounded-xl p-4">
                  <p className="text-gray-500 text-xs text-center mb-3 tracking-widest uppercase font-semibold">Purpose / Regards</p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    {["Resident", "Commercial", "Plots", "Other"].map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 hover:text-[#b5245a] transition-colors">
                        <input
                          type="radio"
                          name="purpose"
                          value={opt}
                          checked={form.purpose === opt}
                          onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                          className="accent-[#b5245a] w-4 h-4"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="border-b border-gray-200 pb-1 focus-within:border-[#b5245a] transition-colors">
                  <textarea
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={3}
                    className="w-full text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent py-1 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#b5245a] text-white font-bold text-sm py-4 uppercase tracking-widest hover:bg-[#8f1a46] transition-colors rounded-lg mt-2"
                >
                  Send Message
                </button>

              </form>
            )}
          </div>
        </div>
      </section>

    </main>
  );
}
