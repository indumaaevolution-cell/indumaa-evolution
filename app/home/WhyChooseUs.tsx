const features = [
  {
    num: "01",
    title: "Expert Leadership",
    desc: "Guided by the visionary real estate tycoon Mr. Manish Singh, ensuring trusted, strategic, and future-ready decisions for every client.",
    icon: (
      <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Professional Team",
    desc: "We operate with highly experienced industry experts dedicated to delivering value-driven, world-class real estate services at every step.",
    icon: (
      <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Strong Market Presence",
    desc: "A trusted brand in Delhi NCR and Dubai, offering diverse, high-quality real estate solutions across the most prime locations.",
    icon: (
      <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Commitment to Trust & Quality",
    desc: "From planning to delivery, we ensure full transparency, reliability, and premium standards that consistently exceed client expectations.",
    icon: (
      <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#f4f4f8] pt-10 pb-24 px-6 relative overflow-hidden">

      {/* Decorative circles */}
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full border border-dashed border-gray-300 opacity-25 pointer-events-none translate-x-1/2 -translate-y-1/4" aria-hidden="true" />
      <div className="absolute left-0 bottom-0 w-72 h-72 rounded-full border border-dashed border-gray-300 opacity-25 pointer-events-none -translate-x-1/2 translate-y-1/4" aria-hidden="true" />

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-12 sm:mb-16">
        <div className="w-10 h-0.5 bg-[#b5245a] mx-auto mb-4" />
        <p className="text-[#b5245a] text-sm italic mb-3 tracking-wide" style={{ fontFamily: "var(--font-lexend)" }}>Why Choose Us</p>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-snug" style={{ fontFamily: "var(--font-lexend)" }}>
          Strong presence in Delhi NCR and Dubai
        </h2>
      </div>

      {/* Cards grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">

        {/* Side diamond accents */}
        <div className="hidden lg:flex absolute -left-6 top-1/2 -translate-y-1/2 z-10">
          <span className="w-4 h-4 bg-[#b5245a] block" style={{ clipPath: "polygon(50% 0%,100% 50%,50% 100%,0% 50%)" }} />
        </div>
        <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10">
          <span className="w-4 h-4 bg-[#b5245a] block" style={{ clipPath: "polygon(50% 0%,100% 50%,50% 100%,0% 50%)" }} />
        </div>

        {features.map((f, idx) => (
          <div
            key={f.num}
            className="group relative bg-[#1a1a2e] rounded-2xl rounded-tr-none rounded-bl-none p-8 flex flex-col gap-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            style={{ minHeight: "340px" }}
          >
            {/* Gradient glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at top left, rgba(181,36,90,0.12) 0%, transparent 70%)" }}
            />

            {/* Top row: icon + number */}
            <div className="flex items-start justify-between">
              {/* Icon circle */}
              <div className="w-14 h-14 rounded-full bg-[#b5245a]/10 border border-[#b5245a]/30 flex items-center justify-center text-[#b5245a] group-hover:bg-[#b5245a] group-hover:text-white transition-colors duration-300">
                {f.icon}
              </div>
              {/* Number badge */}
              <span className="text-gray-600 text-xs font-bold tracking-widest bg-white/5 px-2.5 py-1 rounded-full">
                {f.num}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-white font-bold text-base leading-snug tracking-wide">
              {f.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed flex-1">
              {f.desc}
            </p>

            {/* Bottom accent line — expands on hover */}
            <div className="w-10 group-hover:w-20 h-0.5 bg-[#b5245a] transition-all duration-300 rounded-full" />

            {/* Corner decoration */}
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#b5245a]/20 rounded-br-2xl pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
}
