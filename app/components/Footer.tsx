import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-16 px-8 md:px-16 border-t border-[#e5e5e5] bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="text-sm font-medium">bhatia dental</p>
            <p className="mt-3 text-xs text-[#8a8a8a] leading-relaxed max-w-xs">
              Precision dentistry at Skyline Plaza, Level 42, Medical District.
              Open Monday–Saturday, 9 AM – 7 PM.
            </p>
            <div className="mt-5 flex gap-4">
              {["instagram", "linkedin", "twitter"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="text-xs text-[#8a8a8a] hover:text-black transition-colors duration-200 tracking-[0.1em] uppercase"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#8a8a8a] mb-4 uppercase">Services</p>
            <ul className="space-y-2.5">
              {[
                "aesthetic veneers",
                "3d implantology",
                "orthodontics",
                "laser whitening",
                "structural restoration",
                "cosmetic analysis",
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="#services"
                    className="text-xs text-[#555] hover:text-black transition-colors duration-200"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#8a8a8a] mb-4 uppercase">Contact</p>
            <ul className="space-y-2.5 text-xs text-[#555]">
              <li>+91 12345 67890</li>
              <li>hello@bhatiadental.com</li>
              <li className="pt-2">
                <Link
                  href="/book"
                  className="inline-block px-5 py-2.5 bg-black text-white text-xs rounded-full hover:bg-[#1a1a1a] transition-colors"
                >
                  book now
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#e5e5e5] flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-[#aaa]">
          <p>© 2024 Bhatia Dental. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
