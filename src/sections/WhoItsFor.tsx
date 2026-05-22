import { Building2, Pill, HeartHandshake, Landmark, Shield } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

const segments = [
    {
        icon: <Building2 className="w-5 h-5 text-teal-600" />,
        title: 'Clinics & Hospitals',
        body: 'Digitise workflows, access verified patient records, and reduce the documentation burden on staff.',
        cta: 'Onboard your facility',
        bgClass: 'bg-teal-50/30',
        borderClass: 'border-teal-100',
        textClass: 'text-teal-600',
        hoverGlow: 'rgba(20,184,166,0.15)',
    },
    {
        icon: <Pill className="w-5 h-5 text-blue-600" />,
        title: 'Pharmacies',
        body: 'Verify prescriptions in real time, link to patient records, and enable safer medication continuity.',
        cta: 'Become a pharmacy partner',
        bgClass: 'bg-blue-50/30',
        borderClass: 'border-blue-100',
        textClass: 'text-blue-600',
        hoverGlow: 'rgba(37,99,235,0.15)',
    },
    {
        icon: <HeartHandshake className="w-5 h-5 text-emerald-600" />,
        title: 'NGOs & Donors',
        body: 'Disburse funds with full transparency, cut leakage, and measure outcomes in real time.',
        cta: 'Start a programme pilot',
        bgClass: 'bg-emerald-50/30',
        borderClass: 'border-emerald-100',
        textClass: 'text-emerald-600',
        hoverGlow: 'rgba(16,185,129,0.15)',
    },
    {
        icon: <Landmark className="w-5 h-5 text-purple-600" />,
        title: 'Governments',
        body: 'Deploy national-scale infrastructure for health identity, records, and benefit distribution.',
        cta: 'Request a government demo',
        bgClass: 'bg-purple-50/30',
        borderClass: 'border-purple-100',
        textClass: 'text-purple-600',
        hoverGlow: 'rgba(147,51,234,0.15)',
    },
    {
        icon: <Shield className="w-5 h-5 text-amber-600" />,
        title: 'Insurers',
        body: 'Streamline claims verification, reduce fraud, and gain full visibility into spending.',
        cta: 'Explore payer integrations',
        bgClass: 'bg-amber-50/30',
        borderClass: 'border-amber-100',
        textClass: 'text-amber-600',
        hoverGlow: 'rgba(217,119,6,0.15)',
    },
]

export default function WhoItsFor() {

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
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
        <section className="py-24 bg-white text-brand-dark" data-purpose="stakeholders" id="who-its-for">
            <div className="container mx-auto px-6">
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">WHO IT'S FOR</span>
                    <h2 className="text-4xl md:text-5xl font-display max-w-3xl">
                        Built for every stakeholder in the <span className="text-brand-teal">healthcare chain.</span>
                    </h2>
                </motion.div>

                <motion.div
                    className="grid md:grid-cols-3 lg:grid-cols-5 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    {segments.map((s, i) => (
                        <motion.div
                            variants={cardVariants}
                            whileHover={{
                                y: -6,
                                boxShadow: `0 0 30px ${s.hoverGlow}, 0 16px 32px rgba(0,0,0,0.06)`,
                            }}
                            className={`p-8 rounded-2xl border ${s.bgClass} ${s.borderClass} transition-all duration-300 cursor-default`}
                            key={i}
                        >
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-10 h-10 bg-white shadow-sm flex items-center justify-center rounded mb-6"
                            >
                                {s.icon}
                            </motion.div>
                            <h3 className="font-bold mb-2">{s.title}</h3>
                            <p className="text-sm text-gray-500 mb-6">{s.body}</p>
                            <a href="#contact" className={`text-xs font-bold hover:underline ${s.textClass}`}>
                                {s.cta} &rarr;
                            </a>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
