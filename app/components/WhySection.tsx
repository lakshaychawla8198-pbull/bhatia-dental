const pillars = [
  {
    icon: "◎",
    title: "digital precision",
    desc: "CBCT 3D imaging, intraoral scanning, and AI-assisted treatment planning for outcomes that are measurable and repeatable.",
  },
  {
    icon: "◈",
    title: "same-day care",
    desc: "CEREC in-office milling delivers custom crowns and veneers in a single appointment — no temporaries, no return visits.",
  },
  {
    icon: "◇",
    title: "sterilization protocol",
    desc: "Class B autoclave sterilization with biological validation. Every surface, every instrument, every time.",
  },
  {
    icon: "◐",
    title: "comfort-first design",
    desc: "Warm lighting, noise-cancelling rooms, and conscious sedation options for the most anxious patients.",
  },
];

export default function WhySection() {
  return (
    <section className="py-24 px-8 md:px-16 bg-black text-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-[11px] tracking-[0.2em] text-white/40 mb-4">WHY BHATIA DENTAL</p>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
              clinical excellence,
              <br />
              <em className="italic font-light text-[#c8b8e8]">redefined.</em>
            </h2>
            <p className="mt-6 text-white/60 text-sm leading-relaxed max-w-sm">
              We don't just treat teeth. We architect smiles with the precision of craftsmen and the
              care of physicians. Every treatment is personalised, evidence-based, and designed to last.
            </p>
            <div className="mt-8 flex gap-6 text-sm">
              <div>
                <p className="text-2xl font-light">ISO</p>
                <p className="text-white/40 text-xs tracking-wider mt-0.5">CERTIFIED</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="text-2xl font-light">JCI</p>
                <p className="text-white/40 text-xs tracking-wider mt-0.5">ACCREDITED</p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="text-2xl font-light">ADA</p>
                <p className="text-white/40 text-xs tracking-wider mt-0.5">MEMBER</p>
              </div>
            </div>
          </div>

          {/* Right: pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-colors duration-200"
              >
                <span className="text-[#c8b8e8] text-xl">{p.icon}</span>
                <h3 className="mt-4 text-sm font-medium">{p.title}</h3>
                <p className="mt-2 text-xs text-white/50 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
