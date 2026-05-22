import Section from "@/components/Section"

export default function Pricing() {
  return (
    <Section className="py-16 sm:py-20" id="planos" style={{ backgroundColor: "#0f0f1a" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-1.5 text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "#22D3EE" }}>Planos</div>
          <h2 className="font-display text-2xl font-black uppercase tracking-[-0.02em] text-white sm:text-3xl md:text-4xl">Invista no<br /><span style={{ color: "#5B21B6" }}>seu projeto</span></h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { name: "Indie", price: "R$ 9.900", desc: "Projetos menores e equipes enxutas" },
            { name: "Studio", price: "R$ 24.900", desc: "Jogos completos com produção profissional", featured: true },
            { name: "AAA", price: "Sob consulta", desc: "Grandes produções e projetos ambiciosos" },
          ].map((p) => (
            <div key={p.name} className="relative text-center p-6 sm:p-8" style={{
              backgroundColor: p.featured ? "rgba(91,33,182,0.08)" : "#0a0a0a",
              border: p.featured ? "1px solid rgba(34,211,238,0.2)" : "1px solid rgba(34,211,238,0.04)"
            }}>
              {p.featured && <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 text-[9px] font-bold tracking-[0.15em] uppercase" style={{ backgroundColor: "#22D3EE", color: "#0a0a0a" }}>Popular</div>}
              <h3 className="font-display text-base font-black text-white sm:text-lg">{p.name}</h3>
              <div className="font-display text-3xl font-black mt-3 sm:text-4xl" style={{ color: "#22D3EE" }}>{p.price}</div>
              <p className="mt-2 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{p.desc}</p>
              <a href="https://wa.me/5547XXXXXXXX" className="mt-5 inline-block w-full py-3 text-[10px] font-bold tracking-[0.12em] uppercase transition-all" style={{ border: "1px solid rgba(34,211,238,0.15)", color: "#22D3EE" }}>SOLICITAR</a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
