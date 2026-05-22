import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import WhatWeSolve from './sections/WhatWeSolve'
import Solutions from './sections/Solutions'
import AISandbox from './sections/AISandbox'
import HowItWorks from './sections/HowItWorks'
import WhoItsFor from './sections/WhoItsFor'
import Security from './sections/Security'
import Impact from './sections/Impact'
import Pricing from './sections/Pricing'
import Blog from './sections/Blog'
import FAQ from './sections/FAQ'
import FinalCTA from './sections/FinalCTA'
import ContactModal from './components/ContactModal'

export default function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [modalType, setModalType] = useState<'demo' | 'pilot' | 'partnership' | 'general'>('general')

  const openContactModal = (type: 'demo' | 'pilot' | 'partnership' | 'general' = 'general') => {
    setModalType(type)
    setContactModalOpen(true)
  }

  return (
    <>
      <Navbar onContactClick={openContactModal} />
      <main>
        <Hero onContactClick={openContactModal} />
        <WhatWeSolve />
        <Solutions onContactClick={openContactModal} />
        <AISandbox />
        <HowItWorks />
        <WhoItsFor />
        <Security />
        <Impact />
        <Pricing onContactClick={openContactModal} />
        <Blog />
        <FAQ />
        <FinalCTA onContactClick={openContactModal} />
      </main>
      <Footer />
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        defaultType={modalType}
      />
    </>
  )
}
