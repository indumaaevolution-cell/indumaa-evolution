import Image from "next/image";

const leaders = [
  {
    eyebrow: "More About Us",
    heading: "The Mind That Started It All",
    dropCapLetter: "M",
    dropCapRest: "r. MANISH SINGH IS THE FOUNDER, MANAGING DIRECTOR AND CEO OF INDUMAA EVOLUTION PVT. LTD.",
    body: `Manish Singh is the Founder, Managing Director and CEO of Indumaa Evolution Pvt. Ltd. With hands-on experience in real estate construction, sales and consultancy, he leads the company's business strategy, project selection and expansion across India and Dubai. Mr. Singh believes that good real estate advice starts with understanding what the client wants to achieve. Whether a client is buying a residential plot, evaluating a premium property or planning a long-term investment, he looks at the fundamentals that shape its value: location, connectivity, infrastructure development and market demand. Under his leadership, Indumaa Evolution has expanded its advisory work from Delhi NCR to emerging markets such as Dholera, Gujarat, and international opportunities in Dubai. He sets a clear standard for his team: communicate openly, explain each property in its market context and stay accessible to clients throughout the buying process.`,
    name: "Mr. Manish Singh",
    role: "Founder, Managing Director & CEO",
    avatar: "/ceo2.png",
    accentSide: "left" as const,
  },
  {
    eyebrow: "More About Us",
    heading: "About the Director",
    dropCapLetter: "M",
    dropCapRest: "",
    body: `R. Yuvraj Singh is the Director of Indumaa Evolution Pvt. Ltd. a rapidly growing real estate organization known for its commitment to quality, transparency, and client satisfaction. With years of experience in the property market, he has built a strong reputation for delivering successful residential and commercial projects while ensuring exceptional value for both homebuyers and investors. Under his leadership, Indumaa Evolution has expanded its footprint across multiple high-potential markets, offering reliable real estate solutions backed by market research, innovative strategies, and a customer-first approach. Yuvraj's deep understanding of buyer needs, investment patterns, and emerging real estate trends enables him to guide clients toward informed and secure property decisions.`,
    name: "Yuvraj Singh",
    role: "Director",
    avatar: "/own2.jpeg",
    accentSide: "right" as const,
  },
];

export default function LeadershipSection() {
  return (
    <section className="w-full bg-[#f8f5ed] py-20 px-6 relative overflow-hidden">

      {/* Section header */}
      <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-14">
        <div className="w-8 h-0.5 bg-[#b5245a] mx-auto mb-3" />
        <p className="text-[#b5245a] text-sm italic mb-2">Our Leadership</p>
        <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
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
                  className="absolute -top-4 -left-2 text-[5rem] sm:text-[8rem] font-extrabold text-gray-100 leading-none select-none pointer-events-none"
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
                  {leader.name === "Mr. Manish Singh" ? (
                    <>
                      Manish Singh is the Founder, Managing Director and CEO of Indumaa Evolution Pvt. Ltd. With hands-on experience in real estate construction, sales and consultancy, he leads the company&apos;s business strategy, project selection and expansion across <strong className="font-bold text-gray-900">India and Dubai</strong>. Mr. Singh believes that good real estate advice starts with understanding what the client wants to achieve. Whether a client is buying a residential plot, evaluating a premium property or planning a long-term investment, he looks at the fundamentals that shape its value: location, connectivity, infrastructure development and market demand. Under his leadership, Indumaa Evolution has expanded its advisory work from <strong className="font-bold text-gray-900">Delhi NCR</strong> to emerging markets such as <strong className="font-bold text-gray-900">Dholera, Gujarat</strong>, and <strong className="font-bold text-gray-900">international opportunities in Dubai</strong>. He sets a clear standard for his team: communicate openly, explain each property in its market context and stay accessible to clients throughout the buying process.
                    </>
                  ) : (
                    <>
                      <strong className="font-bold text-gray-900">R. Yuvraj Singh is the Director of Indumaa Evolution Pvt. Ltd.</strong> a rapidly growing real estate organization known for its commitment to quality, transparency, and client satisfaction. With years of experience in the property market, he has built a strong reputation for delivering successful <strong className="font-bold text-gray-900">residential and commercial projects</strong> while ensuring exceptional value for both homebuyers and investors. Under his leadership, Indumaa Evolution has expanded its footprint across multiple high-potential markets, offering reliable real estate solutions backed by <strong className="font-bold text-gray-900">market research, innovative strategies, and a customer-first approach</strong>. Yuvraj&apos;s deep understanding of buyer needs, investment patterns, and emerging real estate trends enables him to guide clients toward informed and secure property decisions.
                    </>
                  )}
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
