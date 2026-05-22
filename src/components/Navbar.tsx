import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-[#0a0a0a]/80 backdrop-blur-xl" style={{ borderColor: "rgba(34,211,238,0.06)" }}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="font-display text-base font-black tracking-[0.25em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#5B21B6] to-[#22D3EE]">METANOL</a>
        <div className="hidden items-center gap-8 md:flex">
          {["processo","servicos","portfolio","planos"].map(h => (
            <a key={h} href={`#${h}`} className="text-[10px] font-bold tracking-[0.18em] uppercase transition-colors hover:text-[#22D3EE]" style={{ color: "rgba(255,255,255,0.25)" }}>{h}</a>
          ))}
          <a href="https://wa.me/5547XXXXXXXX" className="px-5 py-2 text-[10px] font-bold tracking-[0.18em] uppercase transition-all hover:bg-[#5B21B6] hover:text-white rounded-sm" style={{ border: "1px solid rgba(34,211,238,0.15)", color: "#22D3EE" }}>CONTATO</a>
        </div>
        <button className="relative z-50 flex size-11 items-center justify-center md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <div className="flex flex-col gap-1"><motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5" style={{ backgroundColor: "#22D3EE" }} /><motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="block h-0.5 w-5" style={{ backgroundColor: "#22D3EE" }} /><motion.span animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5" style={{ backgroundColor: "#22D3EE" }} /></div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t bg-[#0a0a0a]" style={{ borderColor: "rgba(34,211,238,0.06)" }}>
            <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {["processo","servicos","portfolio","planos"].map(l => (
                <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center rounded px-4 text-[10px] font-bold tracking-[0.15em] uppercase transition-colors hover:text-[#22D3EE]" style={{ color: "rgba(255,255,255,0.25)" }}>{l}</a>
              ))}
              <a href="https://wa.me/5547XXXXXXXX" className="mt-2 flex min-h-11 items-center justify-center bg-[#5B21B6] px-4 text-[10px] font-bold tracking-[0.15em] uppercase text-white rounded-sm">CONTATO</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
