import { UserCheck, Database, CreditCard, ArrowRight } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

const steps = [
    {
        num: '01',
        title: 'Verify Identity',
        icon: <UserCheck className="w-8 h-8 text-brand-teal" />,
        body: 'Patients register once via WelliID — no more duplicate files, no more lost records. One biometric-linked identity across every touchpoint.',
    },
    {
        num: '02',
        title: 'Capture & Access Care',
        icon: <Database className="w-8 h-8 text-brand-teal" />,
        body: 'Records are created and updated through WelliRecord and WelliMate AI. From lab results to prescriptions — all linked, all verifiable.',
    },
    {
        num: '03',
        title: 'Pay, Incentivise & Track',
        icon: <CreditCard className="w-8 h-8 text-brand-teal" />,
        body: 'Payments, subsidies, and rewards run through WelliPay and WelliWallet, with every naira tracked end-to-end by WelliDash.',
    },
]

export default function HowItWorks() {

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.25 }
        }
    }

    const stepVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: 'easeOut' }
        }
    }

    return (
        <section className="py-24 bg-brand-dark text-white text-center" id="how-it-works" data-purpose="process-flow">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">THE PROCESS</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-4">
                        A simple flow built on <br /> <span className="text-brand-teal">serious infrastructure.</span>
                    </h2>
                    <p className="text-brand-gray max-w-xl mx-auto mb-16 leading-relaxed">
                        Three steps. Infinite scale. Every actor in the healthcare system plays their role — connected seamlessly.
                    </p>
                </motion.div>

                {/* Steps */}
                <motion.div
                    className="grid md:grid-cols-3 gap-0 max-w-5xl mx-auto mb-16 relative"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {/* Connecting line (desktop) */}
                    <div className="absolute top-[52px] left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-px bg-gradient-to-r from-brand-teal/20 via-brand-teal/60 to-brand-teal/20 hidden md:block" />

                    {steps.map((step, i) => (
                        <motion.div
                            variants={stepVariants}
                            className="relative flex flex-col items-center px-6 pb-12 md:pb-0"
                            key={i}
                        >
                            {/* Step number */}
                            <div className="text-[10px] font-bold text-brand-teal tracking-widest mb-3 uppercase">Step {step.num}</div>

                            {/* Icon circle */}
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="w-16 h-16 bg-brand-teal/10 border border-brand-teal/30 rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 bg-brand-dark"
                                style={{ boxShadow: '0 0 20px rgba(0,224,184,0.12)' }}
                            >
                                {step.icon}
                            </motion.div>

                            {/* Title */}
                            <h3 className="text-lg font-bold mb-3 text-white">{step.title}</h3>

                            {/* Body */}
                            <p className="text-brand-gray text-sm leading-relaxed max-w-xs">{step.body}</p>

                            {/* Arrow between steps (mobile) */}
                            {i < steps.length - 1 && (
                                <div className="md:hidden flex justify-center mt-8 mb-4 text-brand-teal/40">
                                    <ArrowRight size={20} className="rotate-90" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <motion.a
                        href="#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-block bg-brand-teal text-brand-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all"
                    >
                        Get a rollout blueprint →
                    </motion.a>
                </motion.div>
            </div>
        </section>
    )
}
