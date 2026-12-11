"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const helpfulLinks = [
  { label: "ABOUT", href: "/about" },
  { label: "TESTIMONIALS", href: "/testimonials" },
  { label: "CONTACT", href: "/contact" },
  { label: "BLOG", href: "/blog" },
  { label: "VISION MISSION", href: "/vision-mission" },
  { label: "SCHEDULE MEETING", href: "/schedule-meeting" },
  { label: "OUR PARTNERS", href: "/our-partners" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "#",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#f8f5ed" stroke="none" />
      </svg>
    ),
  },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSent(true);
      setEmail("");
    }
  }

  return (
    <footer className="bg-[#f8f5ed] text-gray-800 font-sans relative overflow-hidden">
      {/* Watermark text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="text-[6rem] md:text-[9rem] font-extrabold text-gray-800/[0.04] leading-none tracking-tight text-center"
          style={{ whiteSpace: "nowrap" }}
        >
          Indumaa
          <br />
          Evolution
        </span>
      </div>

      {/* Top divider dots */}
      <div className="flex items-center justify-center gap-3 pt-5 pb-2">
        <span className="w-2 h-2 rounded-full bg-gray-400" />
        <span className="w-3 h-3 rounded-full bg-[#b5245a]" />
        <span className="w-2 h-2 rounded-full bg-gray-400" />
      </div>

      {/* Main footer grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About Us */}
        <div>
          <h3 className="text-[#b5245a] text-xl font-semibold mb-4">About us</h3>
          <p className="text-gray-900 font-bold text-sm leading-relaxed">
            At INDUMAA EVOLUTION PVT. LTD., we bring together a team of highly skilled
            professionals dedicated to delivering world-class real estate solutions. Under the
            visionary leadership of renowned real estate tycoon Mr. Manish Singh, we have
            established a strong presence in both Delhi NCR and Dubai, offering unmatched expertise
            and trusted services.
          </p>
          <Link
            href="/about"
            className="inline-block mt-4 text-[#b5245a] text-sm hover:underline"
          >
            Read more
          </Link>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-[#b5245a] text-xl font-semibold mb-4">Contact info</h3>
          <div className="space-y-3 text-sm text-gray-900 font-bold">
            <p>
              Call:{" "}
              <a href="tel:+919990347428" className="hover:text-gray-900 transition-colors">
                +91 9990347428
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href="mailto:info@indumaaevolution.com"
                className="hover:text-gray-900 transition-colors"
              >
                info@indumaaevolution.com
              </a>
            </p>
            <p className="leading-relaxed">
              Location: Grandthum by Group-108
              <br />
              A-252 Techzone-IV Greater Noida-West
              <br />
              201308 U.P
            </p>
            <Link
              href="/contact"
              className="inline-block mt-2 text-[#b5245a] text-sm border-b border-dashed border-[#b5245a] pb-0.5 hover:text-gray-900 hover:border-gray-900 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Helpful Links */}
        <div>
          <h3 className="text-[#b5245a] text-xl font-semibold mb-4">Helpful links</h3>
          <ul className="space-y-2">
            {helpfulLinks.map((link) => (
              <li key={link.label} className="flex items-center gap-2">
                <span className="text-[#b5245a] text-xs">&#9654;</span>
                <Link
                  href={link.href}
                  className="text-gray-900 font-bold text-sm hover:text-[#b5245a] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-[#b5245a] text-xl font-semibold mb-4">Subscribe</h3>
          <p className="text-gray-900 font-bold text-sm leading-relaxed mb-5">
            Subscribe to receive exclusive updates, offers, insights, and latest announcements.
          </p>
          {sent ? (
            <p className="text-green-600 text-sm font-medium">
              Thank you for subscribing!
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                required
                className="flex-1 bg-white text-gray-800 text-sm px-4 py-3 outline-none placeholder-gray-400 border border-gray-300 focus:border-[#b5245a] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#b5245a] text-white font-bold text-sm px-5 py-3 hover:bg-[#8f1a46] transition-colors tracking-wider uppercase"
              >
                SEND
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Social Icons Row */}
      <div className="relative z-10 flex justify-center gap-5 py-5 border-t border-gray-300">
        {socialLinks.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            className="text-[#b5245a] hover:text-[#8f1a46] transition-colors"
          >
            {s.icon}
          </a>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 bg-[#ede9df] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-300">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo1.png"
            alt="Indumaa Evolution"
            width={140}
            height={48}
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Copyright */}
        <p className="text-gray-800 font-bold text-xs text-center">
          © INDUMAA EVOLUTION PVT. LTD. 2025 . ALL RIGHTS RESERVED. | DESIGN BY THE CLICKER INDIA
        </p>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 text-[#b5245a] text-xs font-semibold hover:text-gray-800 transition-colors uppercase tracking-wider"
        >
          BACK TO TOP
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M17 11l-5-5-5 5M17 18l-5-5-5 5" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
