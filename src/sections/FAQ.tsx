import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'
import './FAQ.css'

const faqs = [
    {
        q: 'What is Wellinovate?',
        a: "Wellinovate is a blockchain-powered digital health infrastructure platform designed for Africa. We provide unified layers for patient identity (WelliID), electronic health records (WelliRecord), AI-assisted documentation (WelliMate AI), secure payments (WelliPay), and real-time population health dashboards (WelliDash).",
    },
    {
        q: 'Is Wellinovate a hospital or a telemedicine app?',
        a: 'Neither. Wellinovate is an infrastructure provider. We build the secure, interoperable software layer that hospitals, clinics, pharmacies, doctors, telemedicine platforms, insurers, governments, and NGOs use to exchange data, verify identities, and facilitate payments seamlessly.',
    },
    {
        q: 'How does the blockchain-powered EHR work?',
        a: 'WelliRecord uses a secure blockchain layer to store verifiable cryptographic proofs of medical transactions and consent handshakes. The actual sensitive patient health data is encrypted end-to-end and stored off-chain in secure, decentralized nodes (WelliVault). Only the patient can authorize decrypting and sharing their records using their unique biometric key or mobile OTP.',
    },
    {
        q: 'Is patient data secure and HIPAA-compliant?',
        a: 'Absolutely. Security is our foundation. Wellinovate uses advanced AES-256 end-to-end encryption for all data in transit and at rest. Our systems are built to exceed international standards like HIPAA and local regulations like the Nigeria Data Protection Regulation (NDPR). Providers can only view patient data after receiving explicit, time-bounded patient consent.',
    },
    {
        q: 'Can we integrate Wellinovate with existing hospital systems like OpenMRS?',
        a: 'Yes. Our platform is built using FHIR (Fast Healthcare Interoperability Resources) standards and features robust, developer-friendly APIs. We integrate seamlessly with existing Electronic Medical Record (EMR) systems like OpenMRS, DHIS2, and national identity systems to ensure seamless data flow without replacing your current tools.',
    },
    {
        q: 'How does the WelliCoin incentive program work?',
        a: 'WelliCoin is a health-utility token designed to reward preventive care. Health programs, donors, or governments can fund incentive campaigns (e.g., childhood vaccinations, prenatal check-ups, or medication adherence). Patients who complete these actions are awarded WelliCoins, which they can redeem at verified pharmacies, labs, or transport partners in our marketplace.',
    },
    {
        q: 'Who can run a pilot program with Wellinovate?',
        a: 'We partner with progressive private clinic networks, community pharmacies, state ministries of health, NGOs, insurers, and development agencies. If you want to digitize your health network, improve tracking and transparency, or launch targeted health intervention campaigns, we invite you to start a pilot program with us.',
    },
]

export default function FAQ() {
    const [openIdx, setOpenIdx] = useState<number | null>(null)

    const toggle = (idx: number) => {
        const newIdx = openIdx === idx ? null : idx
        if (newIdx !== null && analytics) {
            logEvent(analytics, 'select_content', {
                content_type: 'faq',
                item_id: `faq_${idx}`,
                content_id: faqs[idx].q
            })
        }
        setOpenIdx(newIdx)
    }

    return (
        <section className="py-24 bg-brand-dark text-white border-t border-white/5" data-purpose="faq" id="faq">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">Support</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-4">
                        Frequently Asked <span className="text-brand-teal">Questions</span>
                    </h2>
                    <p className="text-brand-gray max-w-2xl mx-auto">
                        Got questions about Wellinovate? Here is everything you need to know about our digital health infrastructure.
                    </p>
                </motion.div>

                {/* FAQ Accordion List */}
                <div className="space-y-4">
                    {faqs.map((faq, idx) => {
                        const isOpen = openIdx === idx
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.05 }}
                                className={`faq-accordion-item rounded-2xl border border-white/10 overflow-hidden bg-brand-navy/30`}
                            >
                                <button
                                    onClick={() => toggle(idx)}
                                    className="faq-trigger flex items-center justify-between"
                                    aria-expanded={isOpen}
                                >
                                    <span className="flex items-center gap-3 text-sm md:text-base font-bold text-left text-white group-hover:text-brand-teal">
                                        <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors ${isOpen ? 'text-brand-teal' : 'text-brand-gray'}`} />
                                        {faq.q}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                        className="text-brand-gray hover:text-brand-teal"
                                    >
                                        <ChevronDown className="w-5 h-5" />
                                    </motion.div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="content"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            className="faq-content-wrapper"
                                        >
                                            <div className="faq-content">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Need more help CTA */}
                <motion.div
                    className="text-center mt-12 text-brand-gray text-xs"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                >
                    Have other questions? &nbsp;
                    <button onClick={() => window.location.hash = '#contact'} className="text-brand-teal hover:underline font-bold cursor-pointer bg-transparent border-0 p-0">Contact our support team &rarr;</button>
                </motion.div>
            </div>
        </section>
    )
}
