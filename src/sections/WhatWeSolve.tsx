import { AlertTriangle, MapPin, DollarSign, Eye } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

const pains = [
    {
        num: '01',
        icon: <AlertTriangle className="w-5 h-5 text-brand-teal" />,
        title: 'Fragmented Records',
        body: "Patients don't own their history. Providers can't access verified data fast.",
    },
    {
        num: '02',
        icon: <MapPin className="w-5 h-5 text-brand-teal" />,
        title: 'Plural Access Gaps',
        body: 'Clinics are far. Networks are weak. Care arrival is late.',
    },
    {
        num: '03',
        icon: <DollarSign className="w-5 h-5 text-brand-teal" />,
        title: 'High Out-of-Pocket Costs',
        body: 'Families pay too much ad-hoc often without continuity of care.',
    },
    {
        num: '04',
        icon: <Eye className="w-5 h-5 text-brand-teal" />,
        title: 'Invisible Funding & Fraud Risk',
        body: 'Health programs struggle to track where money and services go.',
    },
]

export default function WhatWeSolve() {

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    }

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    }

    return (
        <section className="py-24 bg-white text-brand-dark" data-purpose="problem-statement" id="solutions">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    className="max-w-4xl mb-16"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">THE PROBLEM</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-6">
                        Healthcare fails when systems don't connect.{' '}
                        <span className="text-brand-teal">We connect them.</span>
                    </h2>
                    <p className="text-xl text-gray-600">
                        Africa's healthcare infrastructure is fragmented by design. Wellinovate rebuilds it from the ground-up—unified, verifiable, and patient-centered.
                    </p>
                </motion.div>

                {/* Pain cards */}
                <motion.div
                    className="grid md:grid-cols-4 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {pains.map((p, i) => (
                        <motion.div
                            variants={cardVariants}
                            whileHover={{
                                y: -6,
                                boxShadow: '0 0 30px rgba(0, 224, 184, 0.25), 0 20px 40px rgba(0, 0, 0, 0.3)',
                                borderColor: 'rgba(0, 224, 184, 0.4)'
                            }}
                            className="bg-brand-dark text-white p-8 rounded-2xl relative overflow-hidden group border border-transparent transition-colors duration-300"
                            key={i}
                        >
                            {/* Animated gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/0 to-brand-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <span className="absolute top-4 right-4 text-4xl font-display opacity-10 group-hover:opacity-20 transition-opacity">{p.num}</span>
                            <div className="w-10 h-10 bg-brand-teal/20 rounded flex items-center justify-center mb-6 group-hover:bg-brand-teal/30 transition-colors duration-300">
                                {p.icon}
                            </div>
                            <h3 className="font-bold mb-4 relative z-10">{p.title}</h3>
                            <p className="text-sm text-brand-gray relative z-10">{p.body}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
