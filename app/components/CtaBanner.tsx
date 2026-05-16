import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="py-24 px-8 md:px-16 bg-[#ede8f5]">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-light tracking-tight">
            ready to transform
            <br />
            <em className="italic font-light">your smile?</em>
          </h2>
          <p className="mt-4 text-[#555] text-sm max-w-sm leading-relaxed">
            Schedule your complimentary consultation. Our specialists will craft a personalised
            treatment plan designed around your unique anatomy and aesthetic goals.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/book"
            className="px-8 py-4 bg-black text-white text-sm rounded-full hover:bg-[#1a1a1a] transition-colors duration-200 text-center"
          >
            book appointment
          </Link>
          <a
            href="tel:+911234567890"
            className="px-8 py-4 border border-black text-black text-sm rounded-full hover:bg-black/5 transition-colors duration-200 text-center"
          >
            call us now
          </a>
        </div>
      </div>
    </section>
  );
}
