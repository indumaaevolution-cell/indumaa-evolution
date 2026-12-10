import Image from "next/image";

const leaders = [
  {
    eyebrow: "More About Us",
    heading: "The Mind That Started It All",
    dropCapLetter: "B",
    dropCapRest: "EST REAL ESTATE DEVELOPER CONSULTANT IN DELHI/NCR",
    body: `Mr. Manish Singh stands as a cornerstone of the Indumaa Group and the visionary leader behind Indumaa Evolution Pvt. Ltd. He has been instrumental in redefining the company's scope, taking it beyond conventional real estate consultancy into specialized valuation and global investment advisory. With an exceptional eye for property trends and precise valuation, Manish leads a dedicated team that delivers accurate assessments of plots, residential lands, and premium real estate across India and international hubs such as Dubai. His expertise combines in-depth market insight with strategic foresight, enabling clients to make informed, data-driven decisions on high-value investments. Through his dynamic leadership, Indumaa Evolution Pvt. Ltd. has earned a reputation as a trusted name in land valuation and global real estate consultation.`,
    name: "Mr. Manish Singh",
    role: "Founder",
    avatar: "/image.png",
    accentSide: "left" as const,
  },
  {
    eyebrow: "More About Us",
    heading: "About the Director",
    dropCapLetter: "M",
    dropCapRest: "",
    body: `Mr. Yuvraj Singh is the Director of Indumaa Evolution Pvt. Ltd., a rapidly growing real estate organization known for its commitment to quality, transparency, and client satisfaction. With years of experience in the property market, he has built a strong reputation for delivering successful residential and commercial projects while ensuring exceptional value for both homebuyers and investors. Under his leadership, Indumaa Evolution has expanded its footprint across multiple high-potential markets, offering reliable real estate solutions backed by market research, innovative strategies, and a customer-first approach. Yuvraj's deep understanding of buyer needs, investment patterns, and emerging real estate trends enables him to guide clients toward informed and secure property decisions.`,
    name: "Yuvraj Singh",
    role: "Director",
    avatar: "/own2.jpeg",
    accentSide: "right" as const,
  },
];

export default function LeadershipSection() {
  return (
    <section className="w-full bg-[#f8f8fb] py-20 px-6 relative overflow-hidden">

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-14">
        <div className="w-8 h-0.5 bg-[#b5245a] mx-auto mb-3" />
        <p className="text-[#b5245a] text-sm italic mb-2">Our Leadership</p>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
          The People Behind Indumaa Evolution
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {leaders.map((leader) => (
          <div
            key={leader.name}
            className="relative bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300"
          >
            {/* Top accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#b5245a] to-[#e05c8a]" />

            <div className="p-8 flex flex-col flex-1">
              {/* Eyebrow */}
              <p className="text-[#b5245a] text-xs font-bold tracking-widest uppercase mb-2">
                {leader.eyebrow}
              </p>

              {/* Heading */}
              <h3 className="text-2xl font-bold text-gray-900 mb-6 leading-snug">
                {leader.heading}
              </h3>

              {/* Body with drop cap */}
              <div className="text-gray-500 text-sm leading-7 flex-1 relative">
                {/* Large decorative background letter */}
                <span
                  className="absolute -top-4 -left-2 text-[8rem] font-extrabold text-gray-100 leading-none select-none pointer-events-none"
                  aria-hidden="true"
                >
                  {leader.dropCapLetter}
                </span>

                <span className="relative">
                  <span
                    className="float-left text-6xl font-extrabold text-[#b5245a] leading-none mr-3 mt-1 font-serif"
                    style={{ lineHeight: "0.85" }}
                  >
                    {leader.dropCapLetter}
                  </span>
                  {leader.dropCapRest && (
                    <strong className="font-semibold text-gray-700 uppercase text-xs tracking-wide">
                      {leader.dropCapRest}{" "}
                    </strong>
                  )}
                  {leader.body}
                </span>
              </div>

              {/* Profile row */}
              <div className="flex items-center gap-5 mt-8 pt-6 border-t border-gray-100">
                {/* Avatar with ring */}
                <div className="relative shrink-0">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-white ring-2 ring-[#b5245a] shadow-md">
                    <Image
                      src={leader.avatar}
                      alt={leader.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  {/* Online dot */}
                  <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-[#b5245a] rounded-full border-2 border-white" />
                </div>

                <div className="flex-1">
                  <p className="text-gray-900 font-bold text-sm">{leader.name}</p>
                  <p className="text-[#b5245a] text-xs font-bold tracking-widest uppercase mt-0.5">
                    {leader.role}
                  </p>
                </div>

                {/* Quote icon */}
                <div className="text-[#b5245a] opacity-20 text-6xl font-serif leading-none select-none">
                  "
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
