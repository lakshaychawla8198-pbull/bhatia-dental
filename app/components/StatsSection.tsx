const stats = [
  { value: "2,400+", label: "patients treated" },
  { value: "98%", label: "satisfaction rate" },
  { value: "15+", label: "years of excellence" },
  { value: "12", label: "specialist doctors" },
];

export default function StatsSection() {
  return (
    <section className="border-t border-b border-[#e5e5e5] py-16 px-8 md:px-16">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-[clamp(2rem,4vw,3.5rem)] font-light tracking-tight">{s.value}</p>
            <p className="text-xs tracking-[0.15em] text-[#8a8a8a] mt-1 uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
