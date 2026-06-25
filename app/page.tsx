import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Categories } from "@/components/sections/Categories"
import { Stats } from "@/components/sections/Stats"
import { Projects } from "@/components/sections/Projects"
import { News } from "@/components/sections/News"
import { Vision } from "@/components/sections/Vision"
import { Services } from "@/components/sections/Services"
import { ScrollToTop } from "@/components/ui/ScrollToTop"

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Categories />
        <Stats />
        <Projects />
        <News />
        <Vision />
        <Services />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
