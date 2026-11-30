import Hero from '../components/hero/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import RoomShowcase from '../components/RoomShowcase.jsx'
import ServicesSection from '../components/services/ServicesSection.jsx'
import SizeCalculator from '../components/SizeCalculator.jsx'
import Stats from '../components/Stats.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Marquee />
      <RoomShowcase />
      <ServicesSection />
      <SizeCalculator />
      <Stats />
      <Testimonials />
      <CtaBand />
    </>
  )
}
