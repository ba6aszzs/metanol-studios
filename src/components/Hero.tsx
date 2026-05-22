import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Grid neon */}
      <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(rgba(91,33,182,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.04) 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />

      {/* Glow central */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute size-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(91,33,182,0.2) 0%, transparent 60%)" }}
      />

      {/* Hexágonos decorativos */}
      {[{ x: "15%", y: "20%", size: 60 }, { x: "85%", y: "30%", size: 40 }, { x: "10%", y: "75%", size: 50 }, { x: "80%", y: "80%", size: 70 }].map((h, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.05, 0.12, 0.05], rotate: [0, 60, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: i * 0.5 }}
          className="absolute border"
          style={{
            left: h.x, top: h.y, width: h.size, height: h.size * 1.15,
            borderColor: "rgba(34,211,238,0.1)",
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
        />
      ))}

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-block px-4 py-1.5 text-[9px] font-bold tracking-[0.25em] uppercase border rounded-sm mb-6" style={{ borderColor: "rgba(34,211,238,0.15)", color: "#22D3EE" }}>
            Criação de Jogos
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-[clamp(3rem,14vw,6.5rem)] font-black leading-[0.85] tracking-[-0.03em] uppercase"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5B21B6] via-[#22D3EE] to-[#5B21B6]">
            CRIE
          </span>
          <br />
          <span className="text-white">UNIVERSOS</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: "rgba(255,255,255,0.3)" }}>
          Da concepção ao lançamento, transformamos ideias em experiências interativas inesquecíveis.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#servicos" className="flex min-h-12 items-center justify-center px-8 text-xs font-bold tracking-[0.15em] uppercase text-white transition-all hover:brightness-110 sm:min-h-0 sm:py-3.5" style={{ backgroundColor: "#5B21B6" }}>
            NOSSOS SERVIÇOS
          </a>
          <a href="#portfolio" className="flex min-h-12 items-center justify-center px-8 text-xs font-bold tracking-[0.15em] uppercase transition-all sm:min-h-0 sm:py-3.5" style={{ border: "1px solid rgba(34,211,238,0.15)", color: "#22D3EE" }}>
            VER PORTFÓLIO
          </a>
        </motion.div>
      </div>

      {/* Scanline */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34,211,238,0.015) 2px, rgba(34,211,238,0.015) 4px)" }} />
    </section>
  )
}
