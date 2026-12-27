"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  {
    label: "Facebook", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>),
  },
  {
    label: "X (Twitter)", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>),
  },
  {
    label: "Instagram", href: "#",
    icon: (<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>),
  },
  {
    label: "YouTube", href: "#",
    icon: (<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#2b2b2b" stroke="none" /></svg>),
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
  external?: boolean;
  hasDropdown?: boolean;
  children?: NavChild[];
};

const navItems: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "DHOLERA", href: "https://www.dholeragreenz.com/", external: true },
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
        label: "OWN PROJECTS", href: "#",
        subChildren: [
          { label: "Dholera", href: "https://www.dholeragreenz.com/" },
          { label: "MVF", href: "/projects/own/mvf" },
          { label: "ARCADIA VISTA", href: "/projects/own/arcadia-vista" },
        ],
      },
      { label: "DUBAI", href: "/projects/dubai" },
      {
        label: "NOIDA", href: "#",
        subChildren: [
          { label: "COMMERCIAL", href: "/projects/noida/commercial" },
          { label: "RESIDENTIAL", href: "/projects/noida/residential" },
        ],
      },
      {
        label: "GREATER NOIDA WEST", href: "#",
        subChildren: [
          { label: "COMMERCIAL", href: "/projects/greater-noida-west/commercial" },
          { label: "RESIDENTIAL", href: "/projects/greater-noida-west/residential" },
        ],
      },
      {
        label: "YAMUNA EXPRESSWAY", href: "#",
        subChildren: [
          { label: "ACE ESTATE", href: "/projects/yamuna-expressway/ace-estate" },
          { label: "ACE EDIT", href: "/projects/yamuna-expressway/ace-edit" },
        ],
      },
      {
        label: "GHAZIABAD", href: "#",
        subChildren: [
          { label: "TRUVAE FRAGRANCE", href: "/projects/ghaziabad/truvae-fragrance" },
        ],
      },
      {
        label: "DELHI", href: "#",
        subChildren: [
          { label: "OMAXE ESTATE", href: "/projects/delhi/omaxe-estate" },
          { label: "DWARKA 19B", href: "/projects/delhi/dwarka-19b" },
        ],
      },
      {
        label: "GURGAON", href: "#",
        subChildren: [
          { label: "M3M", href: "/projects/gurgaon/m3m" },
          { label: "SHAPOORJI PALLONJI", href: "/projects/gurgaon/shapoorji-pallonji" },
          { label: "SIGNATURE GLOBAL", href: "/projects/gurgaon/signature-global" },
        ],
      },
      {
        label: "MUMBAI", href: "#",
        subChildren: [
          { label: "GODREJ", href: "/projects/mumbai/godrej" },
          { label: "SHAPOORJI PALLONJI", href: "/projects/mumbai/shapoorji-pallonji" },
          { label: "ABHINANDAN LODHA", href: "/projects/mumbai/abhinandan-lodha" },
        ],
      },
      {
        label: "PUNE", href: "#",
        subChildren: [
          { label: "SHAPOORJI PALLONJI", href: "/projects/pune/shapoorji-pallonji" },
        ],
      },
    ],
  },
  { label: "CONTACT", href: "/contact" },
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

// ── Chevron icon ──────────────────────────────────────────────────────────────
function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="14" height="14" fill="none" viewBox="0 0 24 24"
      className={`transition-transform duration-200 shrink-0 ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="10" height="10" fill="none" viewBox="0 0 24 24" className="shrink-0">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Mobile accordion item ─────────────────────────────────────────────────────
function MobileNavItem({
  item,
  closeMenu,
}: {
  item: NavItem;
  closeMenu: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  if (!item.hasDropdown) {
    if (item.external) {
      return (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
          className="flex items-center px-5 py-2.5 text-xs font-bold text-gray-800 border-b border-gray-100 hover:bg-pink-50 hover:text-[#b5245a] transition-colors uppercase tracking-wide"
        >
          {item.label}
        </a>
      );
    }
    return (
      <Link
        href={item.href}
        onClick={closeMenu}
        className="flex items-center px-5 py-2.5 text-xs font-bold text-gray-800 border-b border-gray-100 hover:bg-pink-50 hover:text-[#b5245a] transition-colors uppercase tracking-wide"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="border-b border-gray-100">
      {/* Level-1 toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-2.5 text-xs font-bold text-gray-800 hover:bg-pink-50 hover:text-[#b5245a] transition-colors uppercase tracking-wide"
      >
        {item.label}
        <ChevronDown open={open} />
      </button>

      {open && (
        <div className="bg-gray-50">
          {item.children?.map((child) => {
            const hasSub = !!(child.subChildren && child.subChildren.length > 0);
            const subOpen = openSub === child.label;

            if (!hasSub) {
              return (
                <Link
                  key={child.label}
                  href={child.href}
                  onClick={(e) => { if (child.href === "#") e.preventDefault(); else closeMenu(); }}
                  className="flex items-center gap-2 pl-9 pr-5 py-2 text-[11px] font-semibold text-gray-600 hover:text-[#b5245a] hover:bg-pink-50 transition-colors border-t border-gray-100 uppercase tracking-wide"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#b5245a] shrink-0" />
                  {child.label}
                </Link>
              );
            }

            return (
              <div key={child.label} className="border-t border-gray-100">
                {/* Level-2 toggle */}
                <button
                  onClick={() => setOpenSub(subOpen ? null : child.label)}
                  className="w-full flex items-center justify-between pl-9 pr-5 py-2 text-[11px] font-semibold text-gray-600 hover:text-[#b5245a] hover:bg-pink-50 transition-colors uppercase tracking-wide"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b5245a] shrink-0" />
                    {child.label}
                  </span>
                  <ChevronDown open={subOpen} />
                </button>

                {subOpen && (
                  <div className="bg-white">
                    {child.subChildren!.map((sub) => (
                      sub.href.startsWith("http") ? (
                        <a
                          key={sub.label}
                          href={sub.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeMenu}
                          className="flex items-center gap-2 pl-14 pr-5 py-1.5 text-[11px] text-gray-500 hover:text-[#b5245a] hover:bg-pink-50 transition-colors border-t border-gray-100 uppercase tracking-wide"
                        >
                          <ChevronRight />
                          {sub.label}
                        </a>
                      ) : (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={closeMenu}
                        className="flex items-center gap-2 pl-14 pr-5 py-1.5 text-[11px] text-gray-500 hover:text-[#b5245a] hover:bg-pink-50 transition-colors border-t border-gray-100 uppercase tracking-wide"
                      >
                        <ChevronRight />
                        {sub.label}
                      </Link>
                      )
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Main Header ───────────────────────────────────────────────────────────────
export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const subCloseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleMouseEnter = (label: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setOpenDropdown(null);
      setOpenSubMenu(null);
    }, 300);
  };

  const handleSubMenuEnter = (label: string) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    if (subCloseTimeout.current) clearTimeout(subCloseTimeout.current);
    setOpenSubMenu(label);
  };

  const handleSubMenuLeave = () => {
    subCloseTimeout.current = setTimeout(() => {
      setOpenSubMenu(null);
    }, 300);
  };

  return (
    <header className="w-full font-sans sticky top-0 z-50 shadow-md">

      {/* ── Top Bar ── */}
      <div className="bg-white text-gray-900 text-sm px-4 py-2 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left */}
          <div className="hidden sm:flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="text-[#b5245a] font-semibold uppercase text-xs tracking-wider">CALL:</span>
              <a href="tel:+919990347428" className="hover:text-gray-600 transition-colors text-xs text-gray-900 font-bold">+91 9990347428</a>
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <span className="text-[#b5245a] font-semibold uppercase text-xs tracking-wider">EMAIL:</span>
              <a href="mailto:info@indumaaevolution.com" className="hover:text-gray-600 transition-colors text-xs text-gray-900 font-bold">INFO@INDUMAAEVOLUTION.COM</a>
            </span>
          </div>
          <div className="flex sm:hidden items-center gap-1.5">
            <span className="text-[#b5245a] font-semibold uppercase text-xs tracking-wider">CALL:</span>
            <a href="tel:+919990347428" className="hover:text-gray-600 transition-colors text-xs text-gray-900 font-bold">+91 9990347428</a>
          </div>
          {/* Right */}
          <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col items-end">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="12" height="12" fill="#b5245a" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-900 text-xs font-semibold tracking-wider uppercase">Indumaa Evolution Pvt Ltd</span>
              </div>
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-white font-bold text-sm"
                style={{ background: "#b5245a", clipPath: "polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%)" }}
              >
                5
              </div>
            </div>
        </div>
      </div>

      {/* ── Main Nav Bar ── */}
      <nav className="bg-[#f8f5ed] shadow-sm border-b border-gray-200 py-2 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">

          {/* Logo — smaller on mobile */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo1.png"
              alt="Indumaa Evolution"
              width={160}
              height={52}
              priority
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                {item.hasDropdown ? (
                  <button
                    onClick={() => { setOpenDropdown(openDropdown === item.label ? null : item.label); setOpenSubMenu(null); }}
                    className="flex items-center gap-1 text-[14px] font-extrabold text-gray-800 hover:text-[#b5245a] hover:bg-[#b5245a]/8 transition-all duration-200 px-3 py-2 rounded-md bg-transparent border-none cursor-pointer tracking-wider"
                  >
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 10 10" className="mt-0.5">
                      <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  </button>
                ) : (
                  item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[14px] font-extrabold text-gray-800 hover:text-[#b5245a] hover:bg-[#b5245a]/8 transition-all duration-200 px-3 py-2 rounded-md relative group tracking-wider"
                    >
                      {item.label}
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#b5245a] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
                    </a>
                  ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-[14px] font-extrabold text-gray-800 hover:text-[#b5245a] hover:bg-[#b5245a]/8 transition-all duration-200 px-3 py-2 rounded-md relative group tracking-wider"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#b5245a] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
                  </Link>
                  )
                )}

                {/* Level-1 Dropdown */}
                {item.hasDropdown && openDropdown === item.label && (
                  <div
                    className="absolute top-full left-0 mt-1 w-56 bg-white shadow-xl border border-gray-100 z-50 rounded-lg py-1"
                    onMouseEnter={() => {
                      if (closeTimeout.current) clearTimeout(closeTimeout.current);
                      if (subCloseTimeout.current) clearTimeout(subCloseTimeout.current);
                    }}
                    onMouseLeave={handleMouseLeave}
                  >
                    {item.children?.map((child) => (
                      <div
                        key={child.label}
                        className="relative"
                        onMouseEnter={() => handleSubMenuEnter(child.label)}
                        onMouseLeave={handleSubMenuLeave}
                      >
                        <Link
                          href={child.href}
                          onClick={(e) => { if (child.href === "#") e.preventDefault(); }}
                          className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold uppercase tracking-wide transition-colors border-b border-gray-50 last:border-0 ${
                            openSubMenu === child.label
                              ? "bg-[#b5245a] text-white"
                              : "text-gray-700 hover:bg-[#b5245a] hover:text-white"
                          }`}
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
                          <div
                            className="absolute left-full top-0 w-52 bg-white shadow-xl border border-gray-100 z-50 rounded-lg py-1 -ml-0 pl-2"
                            onMouseEnter={() => {
                              if (closeTimeout.current) clearTimeout(closeTimeout.current);
                              if (subCloseTimeout.current) clearTimeout(subCloseTimeout.current);
                            }}
                            onMouseLeave={handleSubMenuLeave}
                          >
                            {/* invisible bridge to prevent gap */}
                            <div className="absolute right-full top-0 h-full w-3" />
                            {child.subChildren.map((sub) => (
                              sub.href.startsWith("http") ? (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-700 hover:bg-[#b5245a] hover:text-white transition-colors border-b border-gray-50 last:border-0"
                                >
                                  {sub.label}
                                </a>
                              ) : (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-700 hover:bg-[#b5245a] hover:text-white transition-colors border-b border-gray-50 last:border-0"
                              >
                                {sub.label}
                              </Link>
                              )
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

          {/* Connect Now — desktop */}
          <Link
            href="/contact"
            className="hidden lg:flex items-center justify-center bg-[#b5245a] text-white font-bold text-sm px-6 py-3 hover:bg-[#8f1a46] transition-colors tracking-wider uppercase"
          >
            CONNECT NOW
          </Link>

          {/* Hamburger — mobile */}
          <button
            className="lg:hidden flex flex-col justify-center gap-[5px] p-2 rounded"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu (accordion) ── */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <MobileNavItem key={item.label} item={item} closeMenu={closeMenu} />
          ))}
          <div className="p-4 border-t border-gray-100">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="block text-center bg-[#b5245a] text-white font-bold text-sm py-3 hover:bg-[#8f1a46] transition-colors tracking-wider uppercase rounded"
            >
              CONNECT NOW
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
