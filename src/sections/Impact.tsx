import { Syringe, Stethoscope, Pill, BadgeDollarSign, Quote } from 'lucide-react'
import { motion, type Variants } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const metrics = [
    { icon: <Syringe className="w-6 h-6 text-brand-teal" />, label: 'Vaccinations completed', value: 1200000, display: '1.2M+' },
    { icon: <Stethoscope className="w-6 h-6 text-brand-teal" />, label: 'Consultations delivered', value: 450000, display: '450K' },
    { icon: <Pill className="w-6 h-6 text-brand-teal" />, label: 'Medication adherence', value: 89, display: '89%' },
    { icon: <BadgeDollarSign className="w-6 h-6 text-brand-teal" />, label: 'Subsidy distribution accuracy', value: 999, display: '99.9%' },
]

const testimonials = [
    {
        quote: "WelliDash has transformed how we track fund disbursement. We can now prove impact to donors in real time.",
        author: "Director of Operations",
        org: "Leading Lagos-based Health NGO",
    },
    {
        quote: "Our clinic onboarding dropped from 3 weeks to 2 days. WelliID eliminated duplicate patient files entirely.",
        author: "Chief Medical Officer",
        org: "Multi-site Hospital Group, Abuja",
    },
    {
        quote: "For the first time, our rural community health workers can capture patient data offline and sync when connected.",
        author: "Program Lead",
        org: "State Primary Health Care Agency",
    },
]

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!start) return
        let startTime: number | null = null
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
    }, [start, target, duration])

    return count
}

function MetricCard({ metric, index }: { metric: typeof metrics[0]; index: number }) {
    const [inView, setInView] = useState(false)
    const ref = useRef<HTMLDivElement>(null)
    const count = useCountUp(metric.value, 2000, inView)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setInView(true) },
            { threshold: 0.5 }
        )
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    // Format display
    const formatted = metric.display.includes('M')
        ? (count / 1000000).toFixed(1) + 'M+'
        : metric.display.includes('K')
            ? (count / 1000).toFixed(0) + 'K'
            : metric.display.includes('%') && metric.value === 999
                ? (count / 10).toFixed(1) + '%'
                : count + '%'

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-brand-teal/30 transition-colors duration-300"
        >
            <div className="flex items-center justify-between mb-2">
                {metric.icon}
                <span className="text-[8px] text-green-400 font-bold border border-green-400/30 px-2 py-0.5 rounded">LIVE</span>
            </div>
            <p className="text-xs text-brand-gray mb-1">{metric.label}</p>
            <p className="text-2xl font-bold text-white">{inView ? formatted : '0'}</p>
        </motion.div>
    )
}

export default function Impact() {
    const [testimonialIdx, setTestimonialIdx] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setTestimonialIdx(i => (i + 1) % testimonials.length)
        }, 4000)
        return () => clearInterval(timer)
    }, [])

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    }

    return (
        <section className="py-24 bg-brand-navy text-white overflow-hidden" data-purpose="outcomes" id="impact">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left */}
                    <motion.div
                        className="lg:w-1/2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">MEASURABLE OUTCOMES</span>
                        <h2 className="text-4xl md:text-6xl font-display mb-8 leading-tight">
                            Infrastructure designed for <span className="text-brand-teal">measurable outcomes.</span>
                        </h2>
                        <p className="text-brand-gray text-lg mb-10 leading-relaxed">
                            WelliDash gives every stakeholder — clinician, NGO, government — real-time visibility into care delivery, funding flow, and population health.
                        </p>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-block bg-brand-teal text-brand-dark px-8 py-4 rounded-full font-bold hover:bg-white transition-all mb-12"
                        >
                            See impact dashboard demo &rarr;
                        </motion.a>

                        {/* Rotating testimonial */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative min-h-[120px]">
                            <Quote className="w-5 h-5 text-brand-teal/40 mb-3" />
                            <motion.div
                                key={testimonialIdx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <p className="text-sm text-brand-gray leading-relaxed mb-4 italic">
                                    "{testimonials[testimonialIdx].quote}"
                                </p>
                                <div>
                                    <p className="text-xs font-bold text-white">{testimonials[testimonialIdx].author}</p>
                                    <p className="text-[10px] text-brand-gray">{testimonials[testimonialIdx].org}</p>
                                </div>
                            </motion.div>
                            {/* Dots */}
                            <div className="flex gap-1.5 mt-4">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setTestimonialIdx(i)}
                                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === testimonialIdx ? 'bg-brand-teal w-4' : 'bg-white/20'}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right — Metrics */}
                    <motion.div
                        className="lg:w-1/2 grid grid-cols-2 gap-4 w-full"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                    >
                        {metrics.map((m, i) => (
                            <MetricCard key={i} metric={m} index={i} />
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
