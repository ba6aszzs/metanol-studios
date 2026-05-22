import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Stats from "@/components/Stats"
import WhatsApp from "@/components/WhatsApp"
import Footer from "@/components/Footer"
import Services from "@/sections/Services"
import Process from "@/sections/Process"
import Portfolio from "@/sections/Portfolio"
import Pricing from "@/sections/Pricing"

export default function App() {
  return (
    <div>
      <Navbar c2={"#22D3EE"} display="METANOL STUDIOS" />
      <Hero c1={"#5B21B6"} c2={"#22D3EE"} display="METANOL STUDIOS" segment="Criação de Jogos" motto="Crie universos" />
      <Stats c2={"#22D3EE"} />
      <Process c2={"#22D3EE"} />
      <Services c2={"#22D3EE"} />
      <Portfolio c2={"#22D3EE"} />
      <Pricing c2={"#22D3EE"} />
      <Footer />
      <WhatsApp />
    </div>
  )
}
