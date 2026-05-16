"use client";

import Link from "next/link";

const services = [
  {
    num: "01",
    title: "aesthetic veneers",
    desc: "Precision-milled ceramic shells designed to emulate natural enamel translucency.",
    accent: false,
  },
  {
    num: "02",
    title: "3d implantology",
    desc: "Guided surgery using digital impressions and biocompatible titanium structures.",
    accent: true,
  },
  {
    num: "03",
    title: "orthodontics",
    desc: "Advanced invisible aligner therapy integrated with AI-driven progress tracking.",
    accent: false,
  },
  {
    num: "04",
    title: "laser whitening",
    desc: "Clinical-grade photoactivated bleaching achieving up to 10 shades brighter in a single session.",
    accent: false,
  },
  {
    num: "05",
    title: "structural restoration",
    desc: "Full-arch rehabilitation using ceramic inlays and CEREC same-day crowns.",
    accent: false,
  },
  {
    num: "06",
    title: "cosmetic analysis",
    desc: "Comprehensive digital smile design consultation with 3D simulation preview.",
    accent: false,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 px-8 md:px-16 max-w-[1400px] mx-auto">
      <div className="flex items-baseline justify-between mb-16">
        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-tight">specialties</h2>
        <span className="text-[11px] tracking-[0.2em] text-[#8a8a8a] hidden md:block">
          CATALOG.2024
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {services.map((s) => (
          <div
            key={s.num}
            className={`rounded-2xl p-8 flex flex-col justify-between min-h-[280px] transition-all duration-300 hover:scale-[1.02] cursor-default ${
              s.accent
                ? "bg-[#c8b8e8] text-black"
                : "bg-[#f5f5f5] text-black hover:bg-[#eeeeee]"
            }`}
          >
            <span className="text-sm text-[#8a8a8a] font-light">{s.num}</span>
            <div className="mt-auto">
              <h3 className="text-xl font-light mb-3">{s.title}</h3>
              <p className="text-sm leading-relaxed text-[#555]">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/book"
          className="px-8 py-3.5 bg-black text-white text-sm rounded-full hover:bg-[#1a1a1a] transition-colors duration-200"
        >
          book a consultation
        </Link>
      </div>
    </section>
  );
}
