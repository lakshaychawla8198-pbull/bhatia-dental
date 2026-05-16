"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "The most sophisticated dental experience I've ever had. Dr. Bhatia's veneers transformed my smile completely — natural, precise, and absolutely beautiful.",
    name: "Priya S.",
    role: "Aesthetic Veneers",
    rating: 5,
  },
  {
    text: "I was terrified of implants. The 3D guided surgery was seamless — zero discomfort, and the result looks better than my original teeth.",
    name: "Arjun M.",
    role: "3D Implantology",
    rating: 5,
  },
  {
    text: "Dr. Vance's aligner treatment was meticulous. The AI tracking kept me informed every step of the way. Finished 2 months ahead of schedule.",
    name: "Zara K.",
    role: "Orthodontics",
    rating: 5,
  },
  {
    text: "The clinic itself feels like a luxury spa. The staff is warm and professional. My laser whitening results were immediate and stunning.",
    name: "Rahul T.",
    role: "Laser Whitening",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="py-24 px-8 md:px-16 max-w-[1400px] mx-auto">
      <div className="flex items-baseline justify-between mb-16">
        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-tight">patient stories</h2>
        <span className="text-[11px] tracking-[0.2em] text-[#8a8a8a] hidden md:block">
          REVIEWS.2024
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Quote */}
        <div>
          <div className="flex gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <span key={i} className="text-[#c8b8e8] text-lg">★</span>
            ))}
          </div>
          <blockquote className="text-[clamp(1.1rem,2vw,1.4rem)] font-light leading-relaxed text-[#1a1a1a]">
            "{t.text}"
          </blockquote>
          <div className="mt-8">
            <p className="font-medium text-sm">{t.name}</p>
            <p className="text-xs text-[#8a8a8a] tracking-[0.1em] uppercase mt-0.5">{t.role}</p>
          </div>
        </div>

        {/* Navigation tabs */}
        <div className="flex flex-col gap-3">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setActive(i)}
              className={`text-left px-6 py-4 rounded-xl transition-all duration-200 ${
                active === i
                  ? "bg-black text-white"
                  : "bg-[#f5f5f5] text-[#555] hover:bg-[#eeeeee]"
              }`}
            >
              <p className="text-sm font-light">{item.name}</p>
              <p
                className={`text-xs tracking-[0.1em] uppercase mt-0.5 ${
                  active === i ? "text-white/60" : "text-[#8a8a8a]"
                }`}
              >
                {item.role}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
