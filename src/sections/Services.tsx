import Section from "@/components/Section"

const services = [
  { title: "Game Design", desc: "Mecânicas, level design e narrativa interativa", icon: "🎮" },
  { title: "Arte 2D/3D", desc: "Concept art, modelagem 3D, animação e VFX", icon: "🎨" },
  { title: "Desenvolvimento", desc: "Unity, Unreal Engine e engines proprietárias", icon: "⚡" },
  { title: "Sound Design", desc: "Trilha sonora original, efeitos e dublagem", icon: "🔊" },
  { title: "QA & Testes", desc: "Testes de qualidade, balanceamento e otimização", icon: "🔍" },
  { title: "Portabilidade", desc: "Versões para PC, console, mobile e web", icon: "🚀" },
]

export default function Services() {
  return (
    <Section className="py-16 sm:py-20" id="servicos" style={{ backgroundColor: "#0f0f1a" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-1.5 text-[10px] font-bold tracking-[0.3em] uppercase" style={{ color: "#22D3EE" }}>Serviços</div>
          <h2 className="font-display text-2xl font-black uppercase tracking-[-0.02em] text-white sm:text-3xl md:text-4xl">Tudo que seu<br /><span className="text-[#5B21B6]">jogo precisa</span></h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group text-center p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1" style={{ backgroundColor: "#0a0a0a", border: "1px solid rgba(34,211,238,0.04)" }}>
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full sm:size-16" style={{ backgroundColor: "rgba(91,33,182,0.12)" }}>
                <span className="text-xl">{s.icon}</span>
              </div>
              <h3 className="font-display text-sm font-black text-white sm:text-base">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
