import Link from "next/link";
import Image from "next/image";

// ─── Same projects as ProjectsSection.tsx ─────────────────────────────────────

const projects = [
  {
    id: 1,
    name: "ONE FNG Group 108",
    location: "Sector 108, Noida, Uttar Pradesh",
    tag: "Commercial",
    img: "/image copy 42.png",
    href: "/projects/noida/commercial",
  },
  {
    id: 2,
    name: "Arcadia Vista",
    location: "Greater Noida West, UP",
    tag: "Own Project",
    img: "/image copy 92.png",
    href: "/projects/own/arcadia-vista",
  },
  {
    id: 3,
    name: "Danube Group Dubai",
    location: "Dubai, UAE",
    tag: "Global",
    img: "/image copy 83.png",
    href: "/projects/dubai",
  },
  {
    id: 4,
    name: "M3M",
    location: "Sector 94, Noida, UP",
    tag: "Residential",
    img: "/image copy 93.png",
    href: "/projects/noida/residential",
  },
  {
    id: 5,
    name: "MVF Plots",
    location: "Bagpur Khurd, Haryana",
    tag: "Own Project",
    img: "/mvf2.jpeg",
    href: "/projects/own/mvf",
  },
];

const tagColour: Record<string, string> = {
  "Own Project": "#6b1535",
  Residential: "#1a6b3a",
  Commercial: "#1a3f6b",
  Global: "#6b4e1a",
};

export default function AllProjectsPage() {
  return (
    <main className="bg-[#f8f5ed] min-h-screen w-full">

      {/* ── Hero — full viewport width & height ── */}
      <div className="relative w-full h-screen">
        <Image
          src="/image copy 83.png"
          alt="All Projects"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/65 flex flex-col items-center justify-center gap-4 px-4">
          <p className="text-white/70 text-xs font-bold tracking-[0.35em] uppercase">
            Indumaa Evolution
          </p>
          <h1
            className="text-white text-4xl sm:text-5xl md:text-7xl font-bold text-center leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            All <span className="text-[#f0a0be]">Projects</span>
          </h1>
          <p className="text-white/70 text-base max-w-xl text-center mt-2">
            Explore our complete portfolio across India and beyond
          </p>

          {/* Scroll down indicator */}
          <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-bounce">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12l7 7 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Breadcrumb ── */}
      <div className="w-full bg-white border-b border-gray-100 py-4 px-6">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-[#8b1a4a] transition-colors font-medium uppercase tracking-wide">
            HOME
          </Link>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6" stroke="#8b1a4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-gray-800 font-semibold uppercase tracking-wide">ALL PROJECTS</span>
        </div>
      </div>

      {/* ── Projects Grid — full width with generous padding ── */}
      <section className="w-full px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col"
            >
              {/* Maroon frame + image */}
              <div style={{ padding: "12px", background: "#6b1535", borderRadius: "16px 16px 0 0" }}>
                <div className="relative overflow-hidden rounded-lg" style={{ height: 260 }}>
                  <Image
                    src={project.img}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Tag */}
                  <span
                    className="absolute top-4 left-4 text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
                    style={{ background: tagColour[project.tag] ?? "#8b1a4a" }}
                  >
                    {project.tag}
                  </span>
                  {/* Project name on image bottom */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p
                      className="text-white font-bold text-xl leading-tight"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {project.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="px-6 py-5 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <svg width="15" height="15" fill="none" stroke="#8b1a4a" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{project.location}</span>
                </div>

                <div className="border-b border-[#8b1a4a]/20" />

                <div className="mt-auto pt-1 inline-flex items-center gap-2 bg-[#6b1535] text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg self-start group-hover:bg-[#8b1a4a] transition-colors">
                  VIEW DETAILS
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
