import { Monitor, Fingerprint, FileText, Mic2, Video, Lock, CreditCard, Wallet, Coins, BarChart3, ShoppingBag, FlaskConical } from 'lucide-react'
import { motion, type Variants, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'

const solutions = [
    {
        id: 'A',
        name: 'WelliCare',
        tagline: 'The operating layer for African healthcare.',
        description: "The platform that unifies Wellinovate's entire ecosystem — patients, providers, payers, and partners coordinated in one network.",
        icon: <Monitor className="w-6 h-6" />,
        features: ['Unified network across urban and rural delivery', 'Mobile clinics and community outreach support', 'Verified provider onboarding and access controls'],
        cta: 'Explore WelliCare',
        color: '#0ea5e9',
        badge: 'Core Platform',
        category: 'core',
    },
    {
        id: 'B',
        name: 'WelliID',
        tagline: 'One person. One health identity.',
        description: 'Universal patient identity that eliminates duplicate records and connects every health service, benefit, and encounter to a verified individual.',
        icon: <Fingerprint className="w-6 h-6" />,
        features: ['Biometric or mobile-based verification', 'Links to national ID systems where available', 'Identity-backed access for safer care'],
        cta: 'See the Identity Layer',
        color: '#8b5cf6',
        badge: 'Identity',
        category: 'identity',
    },
    {
        id: 'C',
        name: 'WelliRecord',
        tagline: 'Your health data. Your control.',
        description: 'A patient-owned EHR giving individuals secure access and consent-based sharing across clinics, labs, pharmacies, and telemedicine providers.',
        icon: <FileText className="w-6 h-6" />,
        features: ['Lifelong, portable health record', 'Consent-based sharing and provider access', 'Interoperability-ready architecture'],
        cta: 'View WelliRecord',
        color: '#6366f1',
        badge: 'Health Records',
        category: 'identity',
    },
    {
        id: 'D',
        name: 'WelliMate AI',
        tagline: 'Documentation in seconds. Not hours.',
        description: 'Voice-first AI that captures clinical conversations and generates structured notes, summaries, and follow-ups — built for African accents, languages, and real-world conditions.',
        icon: <Mic2 className="w-6 h-6" />,
        features: ['AI medical scribe (SOAP notes, summaries)', 'Multilingual clinical interpretation', 'Offline-first mode for community health workers'],
        cta: 'Try a Demo Flow',
        color: '#f59e0b',
        badge: 'AI Assistant',
        category: 'ai',
    },
    {
        id: 'E',
        name: 'WelliLink',
        tagline: 'A doctor in your pocket. Anywhere.',
        description: 'A telemedicine gateway built for low bandwidth — with WhatsApp integration, a verified doctor marketplace, and rural access hubs.',
        icon: <Video className="w-6 h-6" />,
        features: ['WhatsApp-first telemedicine access', 'Triage → consultation → follow-up workflows', 'Kiosks and hubs for underserved communities'],
        cta: 'Start a Telemedicine Pilot',
        color: '#10b981',
        badge: 'Telemedicine',
        category: 'ai',
    },
    {
        id: 'F',
        name: 'WelliVault',
        tagline: 'Your medical records. Always available.',
        description: 'An encrypted vault for labs, prescriptions, diagnostics, and medical documents — shared only with patient consent.',
        icon: <Lock className="w-6 h-6" />,
        features: ['Secure storage for records and prescriptions', 'Patient-controlled access permissions', 'Verifiable history for safer medication continuity'],
        cta: 'Explore WelliVault',
        color: '#ef4444',
        badge: 'Secure Storage',
        category: 'identity',
    },
    {
        id: 'G',
        name: 'WelliPay',
        tagline: 'Healthcare finance without borders.',
        description: 'A secure payment layer supporting fiat and on-chain transactions for health services, prescriptions, insurance premiums, and donor funding.',
        icon: <CreditCard className="w-6 h-6" />,
        features: ['NGN and Web3 payment rails', 'Micro-payments and donor disbursement', 'Settlement workflows for providers and programmes'],
        cta: 'Explore WelliPay',
        color: '#06b6d4',
        badge: 'Payments',
        category: 'finance',
    },
    {
        id: 'H',
        name: 'WelliWallet',
        tagline: 'Health finance in one place.',
        description: 'A wallet for health payments, subsidies, incentives, and remittances — usable by patients, clinics, NGOs, donors, and governments.',
        icon: <Wallet className="w-6 h-6" />,
        features: ['Store, send, and receive health funds and tokens', 'Subsidies disbursed directly to patient wallets', 'Offline-friendly for rural settings'],
        cta: 'See Wallet Features',
        color: '#a855f7',
        badge: 'Health Wallet',
        category: 'finance',
    },
    {
        id: 'I',
        name: 'WelliCoin',
        tagline: 'Preventive care that pays.',
        description: 'A utility token that rewards preventive healthcare actions and powers transparent programme incentives — built for real usage, not speculation.',
        icon: <Coins className="w-6 h-6" />,
        features: ['Rewards for vaccination, check-ups, and healthy actions', 'Redeem for meds, transport, insurance, and more', 'Programme governance and loyalty loops'],
        cta: 'Understand WelliCoin',
        color: '#f97316',
        badge: 'Incentives',
        category: 'finance',
    },
    {
        id: 'J',
        name: 'WelliDash',
        tagline: 'Visible impact. Trusted data.',
        description: 'Real-time dashboards for governments, NGOs, donors, and partners to track care delivery, fund disbursement, and health outcomes.',
        icon: <BarChart3 className="w-6 h-6" />,
        features: ['Geo-tagged, timestamped care logs', 'Funding transparency and audit-ready reporting', 'Population-level insights for decision-making'],
        cta: 'View the Dashboards',
        color: '#14b8a6',
        badge: 'Dashboards',
        category: 'intelligence',
    },
    {
        id: 'K',
        name: 'WelliMarket',
        tagline: 'Verified health, one purchase at a time.',
        description: 'A marketplace for verified healthcare products and services — meds, insurance, tests, and kits — purchasable by fiat or WelliCoin.',
        icon: <ShoppingBag className="w-6 h-6" />,
        features: ['Verified suppliers and certified partners', 'Prescription-linked purchasing', 'Incentive-friendly spending loops'],
        cta: 'Browse the Marketplace',
        color: '#ec4899',
        badge: 'Marketplace',
        category: 'intelligence',
    },
    {
        id: 'L',
        name: 'WelliLabs',
        tagline: 'Evidence-first innovation.',
        description: 'WelliLabs runs pilots, field research, and R&D to ensure every solution is evidence-backed and built for local realities.',
        icon: <FlaskConical className="w-6 h-6" />,
        features: ['Field trials and product validation', 'Behavioural health economics research', 'Partnerships with universities and health systems'],
        cta: 'Partner with WelliLabs',
        color: '#64748b',
        badge: 'R&D Engine',
        category: 'intelligence',
    },
]

const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'core', label: 'Core Platform' },
    { id: 'identity', label: 'Identity & Records' },
    { id: 'ai', label: 'AI & Telemedicine' },
    { id: 'finance', label: 'Finance & Payments' },
    { id: 'intelligence', label: 'Data & Intelligence' },
]

export default function Solutions({ onContactClick }: { onContactClick: (type: 'demo' | 'pilot' | 'partnership' | 'general') => void }) {
    const [activeCategory, setActiveCategory] = useState('all')

    const filtered = activeCategory === 'all' ? solutions : solutions.filter(s => s.category === activeCategory)

    const handleCardCta = (solution: typeof solutions[0]) => {
        if (analytics) {
            logEvent(analytics, 'view_item', {
                item_id: solution.id,
                item_name: solution.name,
                item_category: solution.category,
                item_list_name: 'solutions_grid'
            })
        }
        onContactClick('demo')
    }

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30, scale: 0.97 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.45, ease: 'easeOut' }
        },
        exit: {
            opacity: 0,
            y: -20,
            scale: 0.95,
            transition: { duration: 0.2 }
        }
    }

    return (
        <section className="py-24 bg-brand-dark text-white border-y border-white/5 relative overflow-hidden" data-purpose="ecosystem-solutions" id="solutions-grid">
            {/* Ambient background glows */}
            <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-brand-teal/5 rounded-full blur-[120px] opacity-25 mix-blend-screen pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-brand-teal/5 rounded-full blur-[100px] opacity-35 mix-blend-screen pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">THE ECOSYSTEM</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-4">
                        One Ecosystem. Multiple Solutions. <br />
                        <span className="text-brand-teal">One standard of trust.</span>
                    </h2>
                    <p className="text-brand-gray max-w-2xl mx-auto leading-relaxed">
                        Wellinovate isn't a single product — it's a full healthcare infrastructure stack.
                        Start with one module and expand into a national-scale system.
                    </p>
                </motion.div>

                {/* Filter tabs */}
                <motion.div
                    className="flex flex-wrap justify-center gap-3 mb-16"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {categories.map(cat => (
                        <motion.button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 relative overflow-hidden ${
                                activeCategory === cat.id
                                    ? 'bg-brand-teal text-brand-dark shadow-[0_0_25px_rgba(0,224,184,0.35)]'
                                    : 'bg-white/5 border border-white/10 text-brand-gray hover:text-white hover:border-white/20 hover:bg-white/10'
                            }`}
                        >
                            {cat.label}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Solutions grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filtered.map(s => (
                            <motion.div
                                key={s.id}
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                layout
                                whileHover={{
                                    y: -6,
                                    boxShadow: `0 0 40px ${s.color}25, 0 20px 40px rgba(0,0,0,0.4)`,
                                    borderColor: `${s.color}45`
                                }}
                                className="bg-brand-navy/30 backdrop-blur-md p-8 rounded-3xl border border-white/[0.06] shadow-2xl relative overflow-hidden transition-all duration-300 group flex flex-col justify-between"
                            >
                                {/* Hover spotlight overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                     style={{ background: `radial-gradient(circle 200px at 50% 0%, ${s.color}12, transparent)` }} />

                                <div className="relative z-10 flex flex-col h-full justify-between">
                                    <div>
                                        {/* Icon + badge row */}
                                        <div className="flex items-center justify-between mb-6">
                                            <motion.div
                                                whileHover={{ scale: 1.1, rotate: 5 }}
                                                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform"
                                                style={{ backgroundColor: `${s.color}18`, color: s.color }}
                                            >
                                                {s.icon}
                                            </motion.div>
                                            <span className="text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider" style={{ backgroundColor: `${s.color}15`, color: s.color }}>
                                                {s.badge}
                                            </span>
                                        </div>

                                        {/* Name + tagline */}
                                        <h3 className="text-2xl font-display mb-2 text-white transition-colors group-hover:text-brand-teal">{s.name}</h3>
                                        <p className="text-sm font-bold mb-4" style={{ color: s.color }}>{s.tagline}</p>

                                        {/* Description */}
                                        <p className="text-sm text-brand-gray mb-6 leading-relaxed">{s.description}</p>

                                        {/* Features */}
                                        <ul className="text-xs space-y-2.5 mb-8 text-brand-gray/80">
                                            {s.features.map((f, i) => (
                                                <li key={i} className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* CTA */}
                                    <button
                                        onClick={() => handleCardCta(s)}
                                        className="text-sm font-bold flex items-center gap-1.5 transition-all mt-auto group/cta relative z-10 cursor-pointer bg-transparent border-0 p-0"
                                        style={{ color: s.color }}
                                    >
                                        <span>{s.cta}</span>
                                        <span className="group-hover/cta:translate-x-1.5 transition-transform duration-300">&rarr;</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    )
}
