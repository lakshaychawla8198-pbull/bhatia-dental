"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!parallaxRef.current) return;
      const y = window.scrollY;
      parallaxRef.current.style.transform = `translateY(${y * 0.3}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden bg-[#d8d4ce]">
      {/* Background image with parallax */}
      <div ref={parallaxRef} className="absolute inset-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1800&q=80"
          alt="Bhatia Dental clinic interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end pb-16 px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end w-full">
          {/* Left: headline */}
          <div>
            <h1 className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-light text-white tracking-tight">
              precision
              <br />
              <em className="italic font-light">dentistry.</em>
            </h1>
            <p className="mt-6 text-white/80 text-sm max-w-xs leading-relaxed">
              A clinical sanctuary where medical excellence meets architectural serenity.
              Redefining the oral health experience through technology and high-fashion aesthetics.
            </p>
            <div className="mt-8 flex gap-4">
              <Link
                href="/book"
                className="px-6 py-3 bg-white text-black text-sm rounded-full hover:bg-white/90 transition-colors duration-200"
              >
                book appointment
              </Link>
              <Link
                href="#services"
                className="px-6 py-3 border border-white/40 text-white text-sm rounded-full hover:border-white/70 transition-colors duration-200"
              >
                explore services
              </Link>
            </div>
          </div>

          {/* Right: location badge */}
          <div className="flex justify-end">
            <div className="text-right text-white">
              <p className="text-[10px] tracking-[0.2em] text-white/60 mb-1">LOCATION</p>
              <p className="text-base">Skyline Plaza, Level 42</p>
              <p className="text-base">Medical District</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}
