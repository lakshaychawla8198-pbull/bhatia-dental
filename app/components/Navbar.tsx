"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-md border-b border-[#e5e5e5]" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-sm font-medium tracking-wide text-current">
          bhatia dental
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            href="#services"
            className="text-sm text-[#8a8a8a] hover:text-black transition-colors duration-200"
          >
            services
          </Link>
          <Link
            href="#team"
            className="text-sm text-[#8a8a8a] hover:text-black transition-colors duration-200"
          >
            team
          </Link>
          <Link
            href="/book"
            className="text-sm px-5 py-2 bg-black text-white rounded-full hover:bg-[#1a1a1a] transition-colors duration-200"
          >
            book now
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="toggle menu"
        >
          <span
            className={`block h-px w-5 bg-current transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[9px]" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-current transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-5 bg-current transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[9px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-[#e5e5e5] ${
          menuOpen ? "max-h-60" : "max-h-0"
        }`}
      >
        <div className="px-8 py-6 flex flex-col gap-5">
          <Link href="#services" className="text-sm text-[#8a8a8a]" onClick={() => setMenuOpen(false)}>
            services
          </Link>
          <Link href="#team" className="text-sm text-[#8a8a8a]" onClick={() => setMenuOpen(false)}>
            team
          </Link>
          <Link
            href="/book"
            className="text-sm inline-block px-5 py-2.5 bg-black text-white rounded-full w-fit"
            onClick={() => setMenuOpen(false)}
          >
            book now
          </Link>
        </div>
      </div>
    </nav>
  );
}
