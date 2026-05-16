const team = [
  {
    name: "dr. ananya bhatia",
    title: "Chief Aesthetics Officer",
    exp: "12Y EXP",
    tags: ["IMPLANTS", "COSMETICS"],
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    bio: "Internationally trained at King's College London. Pioneer in digital smile design and ceramic restoration techniques.",
  },
  {
    name: "dr. marcus vance",
    title: "Orthodontic Specialist",
    exp: "8Y EXP",
    tags: ["ALIGNERS", "BIOMECHANICS"],
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    bio: "Specialist in clear aligner therapy and interceptive orthodontics. Published researcher in biomechanical tooth movement.",
  },
  {
    name: "dr. priya mehta",
    title: "Implantology Director",
    exp: "10Y EXP",
    tags: ["3D IMAGING", "SURGERY"],
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
    bio: "Sub-specialist in guided implant surgery. Trained at NYU Dental and the ITI Study Club.",
  },
  {
    name: "dr. rohan kapoor",
    title: "Restorative Dentist",
    exp: "7Y EXP",
    tags: ["CEREC", "VENEERS"],
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80",
    bio: "Expert in same-day CEREC crowns and full-mouth rehabilitation. Known for ultra-thin porcelain veneer work.",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-24 px-8 md:px-16 bg-[#f9f9f9]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-baseline justify-between mb-16">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-light tracking-tight">our specialists</h2>
          <span className="text-[11px] tracking-[0.2em] text-[#8a8a8a] hidden md:block">
            TEAM.2024
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div
              key={member.name}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-[#e8e8e8]">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {/* tags */}
                <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-[0.12em] px-2.5 py-1 border border-white/40 text-white rounded-full backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-light">{member.name}</h3>
                <p className="text-[11px] tracking-[0.1em] text-[#8a8a8a] uppercase mt-0.5">
                  {member.title} — {member.exp}
                </p>
                <p className="text-xs text-[#666] leading-relaxed mt-3">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
