"use client";

import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Real Estate in Delhi NCR",
    excerpt: "Discover the emerging trends and investment opportunities in the capital's real estate market.",
    date: "March 15, 2024",
    image: "/ab1.jpeg",
    category: "Market Trends",
  },
  {
    id: 2,
    title: "Why Dubai is a Global Investment Hub",
    excerpt: "Exploring the tax benefits and high ROI potential for Indian investors in Dubai.",
    date: "March 10, 2024",
    image: "/image copy 83.png",
    category: "Global Investment",
  },
  {
    id: 3,
    title: "Home Buying Guide for First-Timers",
    excerpt: "Everything you need to know before signing your first property deal in India.",
    date: "March 05, 2024",
    image: "/aw2.jpeg",
    category: "Guides",
  },
  {
    id: 4,
    title: "Sustainable Living: Green Homes",
    excerpt: "How eco-friendly residential projects are becoming the new standard of luxury.",
    date: "February 28, 2024",
    image: "/image copy 42.png",
    category: "Lifestyle",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-[#f8f5ed] min-h-screen pb-20">
      {/* ── Hero Section ── */}
      <section className="relative w-full h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/image copy 77.png"
          alt="Blog"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 text-center px-4">
          <p className="text-[#f0a0be] text-sm font-bold tracking-[0.3em] uppercase mb-3">Insights & Stories</p>
          <h1 className="text-white text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Our <span className="text-[#b5245a]">Blog</span>
          </h1>
          <div className="w-16 h-1 bg-[#b5245a] mx-auto rounded-full" />
        </div>
      </section>

      {/* ── Blog Grid ── */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post) => (
            <article 
              key={post.id} 
              className="group bg-white rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 border border-gray-100 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-[#b5245a] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                    {post.category}
                  </span>
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {post.date}
                </div>
                
                <h2 className="text-[#1a1a2e] text-2xl font-bold mb-4 group-hover:text-[#b5245a] transition-colors line-clamp-2" style={{ fontFamily: "var(--font-playfair)" }}>
                  {post.title}
                </h2>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto">
                  <Link 
                    href={`/blog/${post.id}`} 
                    className="inline-flex items-center gap-2 text-[#b5245a] font-bold text-xs uppercase tracking-widest group/link"
                  >
                    Read Full Story
                    <div className="w-8 h-px bg-[#b5245a] transition-all duration-300 group-hover/link:w-12" />
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" className="transition-transform duration-300 group-hover/link:translate-x-1">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ── Pagination / Load More ── */}
        <div className="mt-16 text-center">
          <button className="px-10 py-4 border-2 border-[#b5245a] text-[#b5245a] font-bold text-xs uppercase tracking-widest rounded-full hover:bg-[#b5245a] hover:text-white transition-all duration-300">
            Load More Posts
          </button>
        </div>
      </section>
    </main>
  );
}
