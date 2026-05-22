import Section from "@/components/Section"

export default function Portfolio() {
  return (
    <Section className="py-16 sm:py-20" id="portfolio">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-1.5 text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "#22D3EE" }}>Portfólio</div>
          <h2 className="font-display text-2xl font-black uppercase tracking-[-0.02em] text-white sm:text-3xl md:text-4xl">Jogos que<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B21B6] to-[#22D3EE]">marcam</span></h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { title: "Neon Drift", desc: "Corrida cyberpunk com +500K downloads", tag: "Racing" },
            { title: "Shadow Realm", desc: "RPG de ação com lore original", tag: "RPG" },
            { title: "Pixel Quest", desc: "Plataformer retrô com mecânicas modernas", tag: "Plataforma" },
          ].map((c) => (
            <div key={c.title} className="group text-center p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1" style={{ backgroundColor: "#0f0f1a", border: "1px solid rgba(34,211,238,0.04)" }}>
              <div className="mx-auto mb-4 aspect-video flex items-center justify-center" style={{ backgroundColor: "rgba(91,33,182,0.08)" }}>
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(34,211,238,0.2)" }}>{c.tag}</span>
              </div>
              <h3 className="font-display text-sm font-black text-white sm:text-base">{c.title}</h3>
              <p className="mt-2 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
