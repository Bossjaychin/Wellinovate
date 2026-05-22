import { Lock, UserCheck, Eye, FileCheck, Shield } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

const highlights = [
    { icon: <Lock className="w-4 h-4" />, title: 'End-to-end encryption', body: 'All data — in transit and at rest — is fully encrypted using AES-256 and TLS 1.3.' },
    { icon: <Shield className="w-4 h-4" />, title: 'Role-based access control', body: 'Granular permissions for every actor in the ecosystem — no over-exposure of data.' },
    { icon: <UserCheck className="w-4 h-4" />, title: 'Patient consent architecture', body: 'Patients decide exactly who can see their records, and can revoke access at any time.' },
    { icon: <Eye className="w-4 h-4" />, title: 'Immutable audit logs', body: 'Every action is timestamped and tamper-proof — full traceability for regulators and auditors.' },
    { icon: <FileCheck className="w-4 h-4" />, title: 'Compliance-ready design', body: 'Architected to meet NDPR, HIPAA-equivalent, and FHIR regulatory frameworks on deployment.' },
]

const statusTags = [
    { label: 'Audited', color: 'bg-green-500', top: 'top-10', right: 'right-10', left: undefined, bottom: undefined },
    { label: 'Encrypted', color: 'bg-blue-500', bottom: 'bottom-20', left: 'left-0', right: undefined, top: undefined },
    { label: 'Consented', color: 'bg-purple-500', top: 'top-20', left: 'left-10', right: undefined, bottom: undefined },
]

export default function Security() {

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
    }

    const itemVariants: Variants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    }

    return (
        <section className="py-24 bg-white text-brand-dark" data-purpose="security-trust" id="security">
            <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">

                {/* Left — security visual */}
                <motion.div
                    className="lg:w-1/2 relative"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <div className="w-full aspect-square bg-brand-lightCard rounded-full flex items-center justify-center relative">
                        <div className="absolute inset-0 border-[40px] border-brand-teal/5 rounded-full scale-110" />
                        <div className="w-3/4 h-3/4 bg-white rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#00e0b8 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                            <div className="z-10 text-center">
                                <motion.div
                                    animate={{ boxShadow: ['0 0 20px rgba(0,224,184,0.3)', '0 0 50px rgba(0,224,184,0.5)', '0 0 20px rgba(0,224,184,0.3)'] }}
                                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                                    className="w-20 h-20 bg-brand-teal text-white rounded-3xl flex items-center justify-center mx-auto mb-4"
                                >
                                    <Shield className="w-10 h-10" />
                                </motion.div>
                                <p className="font-bold text-xl">Secured</p>
                                <p className="text-xs text-gray-400 mt-1">Always-on protection</p>
                            </div>
                        </div>

                        {/* Floating status tags */}
                        {statusTags.map((tag, i) => (
                            <motion.div
                                key={i}
                                animate={{ y: [0, -6, 0] }}
                                transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
                                className={`absolute ${tag.top ?? ''} ${tag.right ?? ''} ${tag.left ?? ''} ${tag.bottom ?? ''} bg-white px-4 py-2 rounded-full shadow-md text-[10px] font-bold flex items-center gap-2`}
                            >
                                <div className={`w-2 h-2 rounded-full ${tag.color}`} />
                                {tag.label}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right — content */}
                <div className="lg:w-1/2">
                    <motion.span
                        className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        SECURITY & TRUST
                    </motion.span>
                    <motion.h2
                        className="text-4xl md:text-5xl font-display mb-6"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Privacy. <br /> Consent. <br /> Auditability. <br /> Built in.
                    </motion.h2>
                    <motion.p
                        className="text-gray-600 mb-8 leading-relaxed"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        Wellinovate is engineered with security at every layer — not bolted on as an afterthought. Patient data is always protected, always controlled by the patient.
                    </motion.p>

                    <motion.div
                        className="space-y-6 mb-10"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-60px' }}
                    >
                        {highlights.map((h, i) => (
                            <motion.div
                                variants={itemVariants}
                                className="flex items-start gap-4 group"
                                key={i}
                            >
                                <div className="w-8 h-8 bg-brand-teal/10 rounded-lg flex-shrink-0 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal/20 transition-colors duration-300">
                                    {h.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm">{h.title}</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">{h.body}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        className="flex flex-col sm:flex-row items-center gap-6"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className="bg-brand-dark text-white px-8 py-3 rounded-full font-bold text-sm w-full sm:w-auto hover:bg-brand-teal hover:text-brand-dark transition-all text-center"
                        >
                            Review architecture &rarr;
                        </motion.a>
                        <a className="text-sm font-bold text-gray-500 hover:text-brand-dark flex items-center gap-1" href="#contact">
                            Download docs &rarr;
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
