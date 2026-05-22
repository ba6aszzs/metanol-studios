import Section from "@/components/Section"

const steps = [
  { step: "01", title: "Conceito", desc: "Definimos visão, narrativa e mecânicas" },
  { step: "02", title: "Prototipação", desc: "Criamos protótipos jogáveis para validar" },
  { step: "03", title: "Produção", desc: "Arte, som e código ganham vida" },
  { step: "04", title: "Lançamento", desc: "Publicamos e acompanhamos pós-lançamento" },
]

export default function Process() {
  return (
    <Section className="py-16 sm:py-20" id="processo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-1.5 text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "#22D3EE" }}>Processo</div>
          <h2 className="font-display text-2xl font-black uppercase tracking-[-0.02em] text-white sm:text-3xl md:text-4xl">Como criamos<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B21B6] to-[#22D3EE]">seu jogo</span></h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.step} className="text-center p-6 sm:p-8" style={{ backgroundColor: "#0f0f1a", border: "1px solid rgba(34,211,238,0.04)" }}>
              <div className="mx-auto mb-3 flex size-12 items-center justify-center sm:size-14" style={{ backgroundColor: "rgba(91,33,182,0.12)" }}>
                <span className="font-display text-lg font-black" style={{ color: "#22D3EE" }}>{s.step}</span>
              </div>
              <h3 className="font-display text-sm font-black text-white sm:text-base">{s.title}</h3>
              <p className="mt-1 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
