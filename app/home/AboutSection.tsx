import Link from "next/link";
import AboutImageSlider from "./AboutImageSlider";

export default function AboutSection() {
  return (
    <section className="w-full bg-[#f8f5ed] py-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* Left — Text content */}
        <div className="relative">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#b5245a]" />
            <p className="text-[#b5245a] text-xs font-semibold tracking-widest uppercase italic">
              Best Real Estate Property Consultant From India To Abroad
            </p>
          </div>

          {/* Heading */}
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-2 uppercase leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Indumaa Evolution
          </h2>
          <div className="w-16 h-1 bg-[#b5245a] rounded-full mb-7" />

          {/* Drop-cap paragraph */}
          <div className="text-gray-700 text-base leading-8 mb-6">
            <span
              className="float-left text-7xl font-extrabold text-[#b5245a] leading-none mr-3 mt-1"
              style={{ fontFamily: "Georgia, serif", lineHeight: "0.85" }}
            >
              A
            </span>
            <span>
              t{" "}
              <strong className="text-[#b5245a] font-bold">INDUMAA EVOLUTION PVT. LTD.</strong>
              , we bring together a team of highly skilled professionals dedicated to delivering
              world-class real estate solutions. Under the visionary leadership of renowned real
              estate tycoon Mr. Manish Singh, we have established a strong presence in both Delhi
              NCR and Dubai, offering unmatched expertise and trusted services.
            </span>
          </div>
          <p className="text-gray-700 text-base leading-8 mb-8 clear-both">
            From premium residential projects to high-value commercial spaces, our diverse property
            portfolio caters to the unique needs of homebuyers, investors, and businesses. With a
            commitment to excellence, transparency, and innovation, we continue to set new benchmarks
            as the best real estate consultant in Delhi NCR &amp; Dubai.
          </p>

          {/* Stats row */}
          <div className="flex gap-8 mb-8">
            {[
              { num: "15+", label: "Years Experience" },
              { num: "1500+", label: "Happy Clients" },
              { num: "100+", label: "Projects Delivered" },
              { num: "2", label: "Countries" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="text-2xl font-extrabold text-[#b5245a]">{s.num}</span>
                <span className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/about"
            className="inline-flex items-center gap-2 bg-[#b5245a] text-white text-xs font-bold tracking-widest uppercase px-8 py-4 rounded-lg hover:bg-[#8f1a46] transition-colors duration-200 shadow-md"
          >
            Read More
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Right — Auto image slider */}
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xl">
          <AboutImageSlider />

          {/* Decorative dot grid */}
          <div
            className="absolute -bottom-6 -right-6 w-28 h-28 opacity-20 pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage: "radial-gradient(circle, #b5245a 1.5px, transparent 1.5px)",
              backgroundSize: "12px 12px",
            }}
          />
        </div>
      </div>
    </section>
  );
}
