import { Check, Zap, Building2, Globe } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'

const tiers = [
    {
        name: 'Clinic Starter',
        icon: <Building2 className="w-5 h-5" />,
        price: 'Custom',
        sub: 'Per facility / month',
        description: 'For individual clinics and pharmacies starting their digital health journey.',
        color: '#6366f1',
        highlight: false,
        badge: null,
        features: [
            'WelliID patient identity module',
            'WelliRecord EHR (up to 5,000 records)',
            'WelliMate AI clinical scribe',
            'Basic WelliPay integration',
            'Standard onboarding & training',
            'Email support',
        ],
        cta: 'Get started',
    },
    {
        name: 'Provider Network',
        icon: <Zap className="w-5 h-5" />,
        price: 'Custom',
        sub: 'Per network / month',
        description: 'For clinic networks, pharmacy chains, and NGOs managing multiple sites.',
        color: '#00e0b8',
        highlight: true,
        badge: 'Most Popular',
        features: [
            'Everything in Clinic Starter',
            'WelliLink telemedicine gateway',
            'WelliWallet & WelliCoin incentives',
            'WelliVault secure document storage',
            'WelliDash real-time dashboards',
            'Multi-site admin panel',
            'Priority support & SLA',
        ],
        cta: 'Start a pilot',
    },
    {
        name: 'National Scale',
        icon: <Globe className="w-5 h-5" />,
        price: 'Enterprise',
        sub: 'Volume pricing available',
        description: 'For governments, large NGOs, and insurers deploying across regions or nations.',
        color: '#f59e0b',
        highlight: false,
        badge: null,
        features: [
            'Everything in Provider Network',
            'WelliMarket verified marketplace',
            'WelliLabs R&D partnership',
            'Custom API & white-label options',
            'National ID system integration',
            'Regulatory compliance pack',
            'Dedicated success manager',
            '24/7 priority support',
        ],
        cta: 'Request a proposal',
    },
]

export default function Pricing({ onContactClick }: { onContactClick: (type: 'demo' | 'pilot' | 'partnership' | 'general') => void }) {

    const handlePlanCta = (tier: typeof tiers[0]) => {
        if (analytics) {
            logEvent(analytics, 'select_item', {
                item_list_id: 'pricing_tiers',
                item_list_name: 'Pricing',
                items: [{ item_id: tier.name, item_name: tier.name }]
            })
        }
        // Map CTA text to request type
        const type = tier.cta.toLowerCase().includes('pilot') ? 'pilot'
            : tier.cta.toLowerCase().includes('proposal') ? 'partnership'
            : 'demo'
        onContactClick(type)
    }

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    }

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    }

    return (
        <section className="py-24 bg-brand-dark text-white" data-purpose="pricing" id="pricing">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">PLANS & PRICING</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-4">
                        Start small. <span className="text-brand-teal">Scale nationally.</span>
                    </h2>
                    <p className="text-brand-gray max-w-2xl mx-auto">
                        All plans are custom-quoted to your organisation's size and needs. No hidden fees — just transparent infrastructure pricing.
                    </p>
                </motion.div>

                {/* Tier cards */}
                <motion.div
                    className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {tiers.map((tier, i) => (
                        <motion.div
                            key={i}
                            variants={cardVariants}
                            whileHover={{ y: -8, transition: { duration: 0.25 } }}
                            className={`relative rounded-3xl p-8 flex flex-col border transition-all duration-300 ${
                                tier.highlight
                                    ? 'bg-brand-teal text-brand-dark border-brand-teal shadow-[0_0_60px_rgba(0,224,184,0.25)]'
                                    : 'bg-brand-navy border-white/10 hover:border-white/20'
                            }`}
                        >
                            {/* Badge */}
                            {tier.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-dark text-brand-teal text-[10px] font-bold px-4 py-1 rounded-full border border-brand-teal/40">
                                    {tier.badge}
                                </div>
                            )}

                            {/* Icon + name */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tier.highlight ? 'bg-brand-dark/20' : 'bg-white/5'}`}
                                    style={{ color: tier.highlight ? '#021013' : tier.color }}>
                                    {tier.icon}
                                </div>
                                <div>
                                    <p className={`font-bold text-sm ${tier.highlight ? 'text-brand-dark' : 'text-white'}`}>{tier.name}</p>
                                    <p className={`text-[10px] ${tier.highlight ? 'text-brand-dark/60' : 'text-brand-gray'}`}>{tier.sub}</p>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="mb-4">
                                <span className={`text-3xl font-display ${tier.highlight ? 'text-brand-dark' : 'text-white'}`}>{tier.price}</span>
                            </div>

                            {/* Description */}
                            <p className={`text-sm mb-8 leading-relaxed ${tier.highlight ? 'text-brand-dark/70' : 'text-brand-gray'}`}>{tier.description}</p>

                            {/* Features */}
                            <ul className="space-y-3 mb-10 flex-1">
                                {tier.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-sm">
                                        <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                                            tier.highlight ? 'bg-brand-dark/20' : 'bg-brand-teal/10'
                                        }`}>
                                            <Check className={`w-2.5 h-2.5 ${tier.highlight ? 'text-brand-dark' : 'text-brand-teal'}`} />
                                        </div>
                                        <span className={tier.highlight ? 'text-brand-dark/80' : 'text-brand-gray'}>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <motion.button
                                onClick={() => handlePlanCta(tier)}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className={`block w-full text-center py-4 rounded-full font-bold text-sm transition-all cursor-pointer border-0 ${
                                    tier.highlight
                                        ? 'bg-brand-dark text-white hover:bg-brand-navy'
                                        : 'bg-white/5 border border-white/10 text-white hover:bg-brand-teal hover:text-brand-dark hover:border-brand-teal'
                                }`}
                            >
                                {tier.cta} →
                            </motion.button>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Footer note */}
                <motion.p
                    className="text-center text-brand-gray text-xs mt-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    All plans include a 30-day proof-of-concept pilot. &nbsp;
                    <button onClick={() => onContactClick('general')} className="text-brand-teal hover:underline font-bold cursor-pointer bg-transparent border-0 p-0">Talk to our team →</button>
                </motion.p>
            </div>
        </section>
    )
}
