import { Shield, Zap, Globe, Check, ChevronRight } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'
import { useState, useEffect } from 'react'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'

const badges = [
    { icon: <Shield size={13} />, label: 'End-to-end encrypted' },
    { icon: <Zap size={13} />, label: 'Real-time dashboards' },
    { icon: <Globe size={13} />, label: 'FHIR ready' },
    { icon: <Check size={13} />, label: 'Verified providers' },
]

const partners = [
    { name: 'NHIA', sub: 'Nat. Health Insurance' },
    { name: 'NCDC', sub: 'Disease Control' },
    { name: 'WHO', sub: 'Africa Office' },
    { name: 'GIZ', sub: 'Digital Health' },
    { name: 'Gates Foundation', sub: 'Health Equity' },
]

const taglines = ['Trust', 'Access', 'Scale', 'Impact']

// Animated Dashboard Mockup
function DashboardMockup() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
            className="relative w-full max-w-2xl mx-auto mt-16"
        >
            {/* Glow behind */}
            <div className="absolute inset-0 bg-brand-teal/10 blur-[80px] rounded-3xl scale-110" />

            {/* Main card */}
            <div className="relative bg-[#061c21] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                {/* Top bar */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-brand-dark/60">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/70" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                        <div className="w-3 h-3 rounded-full bg-green-500/70" />
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 rounded-full px-3 py-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
                        <span className="text-[10px] text-brand-gray font-mono">WelliDash — Live</span>
                    </div>
                    <div className="text-[10px] text-brand-gray font-mono">v2.4.1</div>
                </div>

                <div className="p-5 grid grid-cols-3 gap-4">
                    {/* Stat cards */}
                    {[
                        { label: 'Active Patients', value: '248,391', delta: '+12.4%', color: '#00e0b8' },
                        { label: 'Consultations Today', value: '1,847', delta: '+8.1%', color: '#6366f1' },
                        { label: 'Fund Disbursed', value: '₦184M', delta: '99.9% acc.', color: '#f59e0b' },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 + i * 0.15 }}
                            className="bg-white/5 rounded-xl p-3 border border-white/5"
                        >
                            <p className="text-[9px] text-brand-gray mb-1">{stat.label}</p>
                            <p className="text-sm font-bold text-white">{stat.value}</p>
                            <p className="text-[9px] font-bold mt-1" style={{ color: stat.color }}>{stat.delta}</p>
                        </motion.div>
                    ))}

                    {/* Chart area */}
                    <div className="col-span-2 bg-white/5 rounded-xl p-3 border border-white/5">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-[9px] text-brand-gray">Care Delivery Trend</p>
                            <div className="flex gap-2">
                                {['7D', '1M', '3M'].map((t, i) => (
                                    <span key={i} className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${i === 1 ? 'bg-brand-teal text-brand-dark' : 'text-brand-gray'}`}>{t}</span>
                                ))}
                            </div>
                        </div>
                        {/* Bar chart */}
                        <div className="flex items-end gap-1.5 h-12">
                            {[40, 55, 48, 70, 65, 80, 72, 90, 85, 95, 88, 100].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ delay: 1.2 + i * 0.05, ease: 'easeOut' }}
                                    className="flex-1 rounded-t-sm origin-bottom"
                                    style={{
                                        height: `${h}%`,
                                        background: i >= 9 ? '#00e0b8' : 'rgba(255,255,255,0.1)'
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Map placeholder */}
                    <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex flex-col">
                        <p className="text-[9px] text-brand-gray mb-2">Coverage Map</p>
                        <div className="flex-1 relative rounded-lg overflow-hidden bg-brand-dark/60">
                            {/* Dot grid */}
                            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#00e0b8 0.5px, transparent 0.5px)', backgroundSize: '6px 6px' }} />
                            {/* Hotspot dots */}
                            {[
                                { top: '30%', left: '45%', size: 8 },
                                { top: '55%', left: '55%', size: 12 },
                                { top: '40%', left: '30%', size: 6 },
                                { top: '65%', left: '40%', size: 10 },
                            ].map((dot, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                                    className="absolute rounded-full bg-brand-teal"
                                    style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex items-center gap-3 px-5 py-3 border-t border-white/5 bg-brand-dark/40">
                    {['WelliID', 'WelliRecord', 'WelliPay', 'WelliLink'].map((mod, i) => (
                        <span key={i} className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/5 text-brand-gray border border-white/5 flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-brand-teal" />{mod}
                        </span>
                    ))}
                    <div className="ml-auto flex items-center gap-1 text-[9px] text-green-400 font-bold">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                        All systems operational
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default function Hero({ onContactClick }: { onContactClick: (type: 'demo' | 'pilot' | 'partnership' | 'general') => void }) {
    const [taglineIdx, setTaglineIdx] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setTaglineIdx(i => (i + 1) % taglines.length)
        }, 2000)
        return () => clearInterval(timer)
    }, [])

    const handleCtaClick = (type: 'demo' | 'pilot') => {
        if (analytics) {
            logEvent(analytics, 'select_promotion', {
                creative_name: 'hero_banner',
                creative_slot: 'hero_cta',
                promotion_name: type === 'demo' ? 'request_demo_hero' : 'start_pilot_hero',
                location_id: 'hero'
            })
        }
        onContactClick(type)
    }

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
    }

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' }
        }
    }

    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-brand-dark" data-purpose="hero">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-brand-teal/20 rounded-full blur-[120px] opacity-30 mix-blend-screen" />
                <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-brand-teal/10 rounded-full blur-[100px] opacity-40 mix-blend-screen" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-teal/30 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center text-center"
                >
                    {/* Badge */}
                    <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-brand-navy/50 border border-brand-teal/30 px-4 py-1.5 rounded-full mb-8">
                        <span className="w-2 h-2 bg-brand-teal rounded-full animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal">Built for Nigeria. Designed for Africa</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-display mb-6 max-w-4xl mx-auto leading-tight text-white">
                        Africa's Digital Health{' '}
                        <span className="text-brand-teal">Infrastructure</span>
                    </motion.h1>

                    {/* Animated tagline */}
                    <motion.p variants={itemVariants} className="text-3xl md:text-4xl font-display mb-8 max-w-3xl mx-auto leading-tight text-white flex items-center justify-center gap-3 flex-wrap">
                        — Rebuilt for{' '}
                        <span className="relative inline-block overflow-hidden">
                            <motion.span
                                key={taglineIdx}
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -30, opacity: 0 }}
                                transition={{ duration: 0.4, ease: 'easeOut' }}
                                className="text-brand-teal inline-block"
                            >
                                {taglines[taglineIdx]}.
                            </motion.span>
                        </span>
                    </motion.p>

                    {/* Description */}
                    <motion.p variants={itemVariants} className="text-brand-gray text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                        Wellinovate powers a unified healthcare ecosystem connecting identity, health records, telemedicine, payments, incentives, and program dashboards.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full">
                        <motion.button
                            onClick={() => handleCtaClick('demo')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="bg-brand-teal text-brand-dark px-8 py-4 rounded-full font-bold text-lg w-full sm:w-auto hover:bg-white transition-all flex items-center justify-center gap-2 cursor-pointer border-0"
                        >
                            Request a Demo <ChevronRight size={18} />
                        </motion.button>
                        <motion.button
                            onClick={() => handleCtaClick('pilot')}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg w-full sm:w-auto hover:bg-white/5 transition-colors cursor-pointer bg-transparent"
                        >
                            Start a Pilot
                        </motion.button>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-8 text-xs font-bold text-brand-gray uppercase tracking-widest border-t border-white/5 pt-12 w-full mb-16">
                        {badges.map((b, i) => (
                            <span key={i} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                                {b.label}
                            </span>
                        ))}
                    </motion.div>

                    {/* Dashboard Mockup */}
                    <DashboardMockup />

                    {/* Partners strip */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="mt-16 w-full"
                    >
                        <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gray text-center mb-6">
                            Trusted by leading health organizations across Africa
                        </p>
                        <div className="flex flex-wrap justify-center items-center gap-8">
                            {partners.map((p, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex flex-col items-center gap-0.5 opacity-40 hover:opacity-70 transition-opacity cursor-default"
                                >
                                    <span className="text-sm font-bold text-white tracking-wide">{p.name}</span>
                                    <span className="text-[9px] text-brand-gray">{p.sub}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
