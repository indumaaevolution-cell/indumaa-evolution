import Link from "next/link";
import Image from "next/image";
import AboutImageSlider from "./AboutImageSlider";

export default function AboutSection() {
  return (
    <section className="w-full bg-white py-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — Text content */}
        <div className="relative">
          {/* Decorative watermark circles */}
          <div
            className="absolute -left-16 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-gray-200 opacity-40 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-8 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-gray-200 opacity-40 pointer-events-none"
            aria-hidden="true"
          />

          {/* Eyebrow */}
          <p className="text-[#b5245a] text-xs font-semibold tracking-widest uppercase italic mb-3">
            Best Real Estate Property Consultant From India To Abroad
          </p>

          {/* Heading */}
          <h2 className="text-xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6 uppercase">
            Indumaa Evolution
          </h2>

          {/* Drop-cap paragraph */}
          <div className="text-gray-600 text-sm leading-7 mb-8">
            <span className="float-left text-6xl font-extrabold text-gray-900 leading-none mr-2 mt-1 font-serif">
              A
            </span>
            <span>
              t{" "}
              <strong className="text-[#b5245a] font-semibold">INDUMAA EVOLUTION PVT. LTD.</strong>
              , we bring together a team of highly skilled professionals dedicated to delivering
              world-class real estate solutions. Under the visionary leadership of renowned real
              estate tycoon Mr. Manish Singh, we have established a strong presence in both Delhi
              NCR and Dubai, offering unmatched expertise and trusted services. From premium
              residential projects to high-value commercial spaces, our diverse property portfolio
              caters to the unique needs of homebuyers, investors, and businesses. With a commitment
              to excellence, transparency, and innovation, we continue to set new benchmarks as the
              best real estate consultant in Delhi NCR &amp; Dubai.
            </span>
          </div>

          {/* CTA Button */}
          <Link
            href="/about"
            className="inline-flex items-center bg-gray-900 text-white text-xs font-bold tracking-widest uppercase px-7 py-4 hover:bg-[#b5245a] transition-colors duration-200"
          >
            Read More
          </Link>

          {/* Small diamond accent at bottom left */}
          <div className="mt-10 flex items-center gap-2">
            <span
              className="w-3 h-3 bg-[#b5245a] inline-block"
              style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
            />
          </div>
        </div>

        {/* Right — Auto image slider */}
        <div className="relative w-full" style={{ minHeight: "380px" }}>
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

      {/* Bottom center divider dot */}
      <div className="flex justify-center mt-12">
        <span
          className="w-3 h-3 bg-[#b5245a] inline-block"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
      </div>
    </section>
  );
}
