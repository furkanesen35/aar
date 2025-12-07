import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import ResearchSection from '@/components/ResearchSection'
import EventsSection from '@/components/EventsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutSection />
      <ResearchSection />
      <EventsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
