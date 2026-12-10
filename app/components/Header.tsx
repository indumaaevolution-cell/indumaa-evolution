"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  {
    label: "Facebook", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>),
  },
  {
    label: "YouTube", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></svg>),
  },
  {
    label: "Instagram", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="white" strokeWidth="1.5" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" /></svg>),
  },
  {
    label: "LinkedIn", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>),
  },
];

type NavChild = {
  label: string;
  href: string;
  subChildren?: { label: string; href: string }[];
};

type NavItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
  children?: NavChild[];
};

const navItems: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "DHOLERA", href: "/testimonials" },
  {
    label: "DUBAI",
    href: "/global-projects",
    hasDropdown: true,
    children: [
      { label: "DANUBE", href: "/global-projects/danube" },
      { label: "AZIZI", href: "/global-projects/azizi" },
      { label: "SOBHA GROUP", href: "/global-projects/sobha-group" },
      { label: "VINCITORE", href: "/global-projects/vincitore" },
      { label: "DAMAC", href: "/global-projects/damac" },
      { label: "BINGHATTI", href: "/global-projects/binghatti" },
    ],
  },
  {
    label: "PROJECTS",
    href: "/projects",
    hasDropdown: true,
    children: [
      {
        label: "OWN PROJECTS", href: "/projects/own",
        subChildren: [
          { label: "Dholera", href: "/projects/own/Dholera" },
          { label: "MVF", href: "/projects/own/mvf" },
          { label: "ARCADIA VISTA", href: "/projects/own/arcadia-vista" },
        ],
      },
      { label: "DHOLERA", href: "/projects/dholera" },
      { label: "DUBAI", href: "/projects/dubai" },
      {
        label: "NOIDA", href: "/projects/noida",
        subChildren: [
          { label: "COMMERCIAL", href: "/projects/noida/commercial" },
          { label: "RESIDENTIAL", href: "/projects/noida/residential" },
        ],
      },
      {
        label: "GREATER NOIDA WEST", href: "/projects/greater-noida-west",
        subChildren: [
          { label: "COMMERCIAL", href: "/projects/greater-noida-west/commercial" },
          { label: "RESIDENTIAL", href: "/projects/greater-noida-west/residential" },
        ],
      },
      {
        label: "YAMUNA EXPRESSWAY", href: "/projects/yamuna-expressway",
        subChildren: [
          { label: "ACE ESTATE", href: "/projects/yamuna-expressway/ace-estate" },
          { label: "ACE EDIT", href: "/projects/yamuna-expressway/ace-edit" },
        ],
      },
      {
        label: "GHAZIABAD", href: "/projects/ghaziabad",
        subChildren: [
          { label: "TRUVAE FRAGRANCE", href: "/projects/ghaziabad/truvae-fragrance" }, 
        ],
      },
      {
        label: "DELHI", href: "/projects/delhi",
        subChildren: [
          { label: "OMAXE ESTATE", href: "/projects/delhi/omaxe-estate" },
          { label: "DWARKA 19B", href: "/projects/delhi/dwarka-19b" },
        ],
      },
      {
        label: "GURGAON", href: "/projects/gurgaon",
        subChildren: [
          { label: "M3M", href: "/projects/gurgaon/m3m" },
          { label: "SHAPOORJI PALLONJI", href: "/projects/gurgaon/shapoorji-pallonji" },
          { label: "SIGNATURE GLOBAL", href: "/projects/gurgaon/signature-global" },
        ],
      },
      {
        label: "MUMBAI", href: "/projects/mumbai",
        subChildren: [
          { label: "GODREJ", href: "/projects/mumbai/godrej" },
          { label: "SHAPOORJI PALLONJI", href: "/projects/mumbai/shapoorji-pallonji" },
          { label: "ABHINANDAN LODHA", href: "/projects/mumbai/abhinandan-lodha" },
        ],
      },
      {
        label: "PUNE", href: "/projects/pune",
        subChildren: [
          { label: "SHAPOORJI PALLONJI", href: "/projects/pune/shapoorji-pallonji" },
        ],
      },
    ],
  },
  { label: "CONTACT", href: "/contact" },
  { label: "BLOG", href: "/blog" },
  {
    label: "ABOUT",
    href: "/about",
    hasDropdown: true,
    children: [
      { label: "ABOUT", href: "/about" },
      { label: "VISION & MISSION", href: "/about/vision-mission" },
      { label: "OUR PARTNERS", href: "/about/our-partners" },
      { label: "SCHEDULE MEETING", href: "/about/schedule-meeting" },
    ],
  },
];

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full font-sans sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="bg-[#2b2b2b] text-white text-sm px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left — call + email (hidden on small screens) */}
          <div className="hidden sm:flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="text-[#b5245a] font-semibold uppercase text-xs tracking-wider">CALL:</span>
              <a href="tel:+919990347428" className="hover:text-gray-300 transition-colors text-xs">+91 9990347428</a>
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <span className="text-[#b5245a] font-semibold uppercase text-xs tracking-wider">EMAIL:</span>
              <a href="mailto:info@indumaaevolution.com" className="hover:text-gray-300 transition-colors text-xs">INFO@INDUMAAEVOLUTION.COM</a>
            </span>
          </div>
          {/* Mobile — only call */}
          <div className="flex sm:hidden items-center gap-1.5">
            <span className="text-[#b5245a] font-semibold uppercase text-xs tracking-wider">CALL:</span>
            <a href="tel:+919990347428" className="hover:text-gray-300 transition-colors text-xs">+91 9990347428</a>
          </div>

          {/* Right — social + rating */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className="text-white hover:text-gray-300 transition-colors">{s.icon}</a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col items-end">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" fill="#b5245a" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-gray-300 mt-0.5">Indumaa Evolution Pvt Ltd</span>
              </div>
              <div className="w-9 h-9 flex items-center justify-center text-white font-bold text-base"
                style={{ background: "#b5245a", clipPath: "polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%)" }}>
                5
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200 py-3 relative">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image src="/logo1.png" alt="Indumaa Evolution" width={180} height={60} priority className="h-14 w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1"> 
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => { item.hasDropdown && setOpenDropdown(item.label); setOpenSubMenu(null); }}
                onMouseLeave={() => { setOpenDropdown(null); setOpenSubMenu(null); }}
              >
                {item.hasDropdown ? (
                  <button
                    onClick={() => { setOpenDropdown(openDropdown === item.label ? null : item.label); setOpenSubMenu(null); }}
                    className="flex items-center gap-1 text-[13px] font-semibold text-gray-700 hover:text-[#b5245a] hover:bg-[#b5245a]/5 transition-all duration-200 px-3 py-2 rounded-md bg-transparent border-none cursor-pointer"
                    style={{ fontFamily: "var(--font-lexend)" }}
                  >
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 10 10" className="mt-0.5">
                      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-[13px] font-semibold text-gray-700 hover:text-[#b5245a] hover:bg-[#b5245a]/5 transition-all duration-200 px-3 py-2 rounded-md relative group"
                    style={{ fontFamily: "var(--font-lexend)" }}
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#b5245a] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
                  </Link>
                )}

                {/* Level-1 Dropdown */}
                {item.hasDropdown && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white shadow-xl border border-gray-100 z-50 rounded-lg py-1">
                    {item.children?.map((child) => (
                      <div
                        key={child.label}
                        className="relative"
                        onMouseEnter={() => child.subChildren && child.subChildren.length > 0 && setOpenSubMenu(child.label)}
                        onMouseLeave={() => setOpenSubMenu(null)}
                      >
                        <Link
                          href={child.href}
                          className={`flex items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors border-b border-gray-50 last:border-0 ${
                            openSubMenu === child.label
                              ? "bg-[#b5245a] text-white"
                              : "text-gray-700 hover:bg-[#b5245a] hover:text-white"
                          }`}
                          style={{ fontFamily: "var(--font-lexend)" }} 
                        >
                          {child.label}
                          {child.subChildren && child.subChildren.length > 0 && (
                            <svg width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </Link>

                        {/* Level-2 Sub-dropdown */}
                        {child.subChildren && child.subChildren.length > 0 && openSubMenu === child.label && (
                          <div className="absolute left-full top-0 w-48 bg-white shadow-xl border border-gray-100 z-50 rounded-lg py-1 ml-1">
                            {child.subChildren.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                className="block px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-700 hover:bg-[#b5245a] hover:text-white transition-colors border-b border-gray-50 last:border-0"
                                style={{ fontFamily: "var(--font-lexend)" }}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Connect Now */}
          <Link href="/contact" className="hidden lg:flex items-center justify-center bg-[#b5245a] text-white font-bold text-sm px-7 py-4 hover:bg-[#8f1a46] transition-colors tracking-wider uppercase">
            CONNECT NOW
          </Link>

          {/* Mobile Hamburger */}
          <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-gray-700 transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-700 transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-700 transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-md">
          {navItems.map((item) => (
            <div key={item.label}>
              <Link href={item.href} className="block px-6 py-3 text-sm font-semibold text-gray-700 hover:text-[#b5245a] hover:bg-gray-50 transition-colors border-b border-gray-100" onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <div key={child.label}>
                  <Link href={child.href} className="block pl-10 pr-6 py-2 text-xs font-semibold text-gray-600 hover:text-[#b5245a] hover:bg-gray-50 transition-colors border-b border-gray-100 uppercase tracking-wide" onClick={() => setMobileMenuOpen(false)}>
                    {child.label}
                  </Link>
                  {child.subChildren?.map((sub) => (
                    <Link key={sub.label} href={sub.href} className="block pl-16 pr-6 py-2 text-xs text-gray-500 hover:text-[#b5245a] hover:bg-gray-50 transition-colors border-b border-gray-100 uppercase tracking-wide" onClick={() => setMobileMenuOpen(false)}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          ))}
          <div className="p-4">
            <Link href="/contact" className="block text-center bg-[#b5245a] text-white font-bold text-sm py-3 hover:bg-[#8f1a46] transition-colors tracking-wider uppercase" onClick={() => setMobileMenuOpen(false)}>
              CONNECT NOW
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
