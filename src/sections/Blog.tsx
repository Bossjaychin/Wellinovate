import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { Calendar, Clock, ArrowRight, Mail, CheckCircle } from 'lucide-react'
import './Blog.css'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'

const posts = [
    {
        id: 1,
        title: 'The Future of Digital Health Passports in West Africa',
        excerpt: 'How unified patient identity systems are breaking down data silos, accelerating insurance validation, and saving lives in regional health emergencies.',
        category: 'identity',
        categoryLabel: 'Identity & Access',
        date: 'May 18, 2026',
        readTime: '5 min read',
        author: {
            name: 'Dr. Amina Bello',
            role: 'Head of Health Policy, Wellinovate',
            initials: 'AB',
            color: '#6366f1',
        },
        // Custom SVG Illustration representing Health Passport
        illustration: (
            <svg className="w-full h-full text-brand-teal" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="220" fill="#061c21" />
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00e0b8" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <rect x="20" y="20" width="360" height="180" rx="16" fill="url(#grad1)" stroke="rgba(255,255,255,0.05)" />
                {/* Simulated Passport Grid */}
                <circle cx="80" cy="80" r="30" fill="rgba(0, 224, 184, 0.1)" stroke="#00e0b8" strokeWidth="1.5" />
                <path d="M72 75c0-2 2-4 4-4h8c2 0 4 2 4 4v10c0 2-2 4-4 4h-8c-2 0-4-2-4-4V75z" fill="#00e0b8" opacity="0.4" />
                <circle cx="80" cy="74" r="3" fill="#00e0b8" />
                
                <rect x="130" y="60" width="180" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
                <rect x="130" y="78" width="120" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
                <rect x="130" y="94" width="150" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
                
                {/* Scanning Lines */}
                <line x1="20" y1="120" x2="380" y2="120" stroke="#00e0b8" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.8" />
                <line x1="20" y1="140" x2="380" y2="140" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1" />
                
                {/* Verified Stamp */}
                <rect x="280" y="140" width="70" height="30" rx="6" fill="rgba(0,224,184,0.08)" stroke="#00e0b8" strokeWidth="1" />
                <text x="315" y="159" fill="#00e0b8" fontSize="8" fontWeight="bold" textAnchor="middle" letterSpacing="1">WelliID</text>
            </svg>
        )
    },
    {
        id: 2,
        title: 'Voice AI in the Clinic: Overcoming the Documentation Burden',
        excerpt: 'Clinicians spend over 3 hours a day typing medical notes. We explore how voice scribe engines adapted to regional accents are returning doctors to what matters: patient care.',
        category: 'ai',
        categoryLabel: 'Medical AI',
        date: 'May 12, 2026',
        readTime: '4 min read',
        author: {
            name: 'Tunde Olatunji',
            role: 'Lead AI Scientist, WelliLabs',
            initials: 'TO',
            color: '#00e0b8',
        },
        // Custom SVG Illustration representing Voice AI & Sound waves
        illustration: (
            <svg className="w-full h-full text-brand-teal" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="220" fill="#061c21" />
                <defs>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00e0b8" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <rect x="20" y="20" width="360" height="180" rx="16" fill="url(#grad2)" stroke="rgba(255,255,255,0.05)" />
                {/* Audio Waves */}
                <g opacity="0.8">
                    <line x1="80" y1="110" x2="80" y2="70" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                    <line x1="100" y1="110" x2="100" y2="60" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                    <line x1="120" y1="110" x2="120" y2="50" stroke="#00e0b8" strokeWidth="3" strokeLinecap="round" />
                    <line x1="140" y1="110" x2="140" y2="75" stroke="#00e0b8" strokeWidth="3" strokeLinecap="round" />
                    <line x1="160" y1="110" x2="160" y2="40" stroke="#00e0b8" strokeWidth="4" strokeLinecap="round" />
                    <line x1="180" y1="110" x2="180" y2="70" stroke="#00e0b8" strokeWidth="3" strokeLinecap="round" />
                    <line x1="200" y1="110" x2="200" y2="85" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                    <line x1="220" y1="110" x2="220" y2="55" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                    <line x1="240" y1="110" x2="240" y2="65" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                </g>
                {/* Mic Icon Overlay */}
                <circle cx="320" cy="110" r="24" fill="rgba(0, 224, 184, 0.1)" stroke="#00e0b8" strokeWidth="1.5" />
                <rect x="315" y="98" width="10" height="16" rx="5" fill="#00e0b8" />
                <path d="M308 108a12 12 0 0024 0" stroke="#00e0b8" strokeWidth="2" strokeLinecap="round" />
                <line x1="320" y1="120" x2="320" y2="127" stroke="#00e0b8" strokeWidth="2" />
            </svg>
        )
    },
    {
        id: 3,
        title: 'Blockchain in Healthcare: Transparency vs Patient Privacy',
        excerpt: 'Decentralized ledgers provide audit-ready proof of services, but storing health data directly on-chain violates privacy laws. Here is how our dual off-chain vault system works.',
        category: 'security',
        categoryLabel: 'Security & Web3',
        date: 'May 04, 2026',
        readTime: '7 min read',
        author: {
            name: 'Obi Ebuka',
            role: 'Lead Cryptographer, Wellinovate',
            initials: 'OE',
            color: '#ef4444',
        },
        // Custom SVG Illustration representing Blockchain security nodes
        illustration: (
            <svg className="w-full h-full text-brand-teal" viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="400" height="220" fill="#061c21" />
                <defs>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#00e0b8" stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <rect x="20" y="20" width="360" height="180" rx="16" fill="url(#grad3)" stroke="rgba(255,255,255,0.05)" />
                {/* Connected Nodes */}
                <circle cx="100" cy="70" r="12" fill="#061c21" stroke="#00e0b8" strokeWidth="2" />
                <circle cx="200" cy="110" r="16" fill="#061c21" stroke="#ef4444" strokeWidth="2" />
                <circle cx="300" cy="70" r="12" fill="#061c21" stroke="#00e0b8" strokeWidth="2" />
                <circle cx="150" cy="150" r="10" fill="#061c21" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                <circle cx="250" cy="150" r="10" fill="#061c21" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                
                {/* Connecting lines */}
                <line x1="112" y1="70" x2="184" y2="105" stroke="rgba(0,224,184,0.4)" strokeWidth="1.5" />
                <line x1="288" y1="70" x2="216" y2="105" stroke="rgba(0,224,184,0.4)" strokeWidth="1.5" />
                <line x1="140" y1="142" x2="188" y2="118" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="260" y1="142" x2="212" y2="118" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                
                {/* Center shield lock */}
                <path d="M195 98v10c0 4 5 7 5 7s5-3 5-7v-10h-10z" fill="#ef4444" />
                <rect x="192" y="102" width="16" height="12" rx="2" fill="#ef4444" />
            </svg>
        )
    }
]

const categories = [
    { id: 'all', label: 'All Insights' },
    { id: 'identity', label: 'Identity & Access' },
    { id: 'ai', label: 'Medical AI' },
    { id: 'security', label: 'Security & Web3' },
]

export default function Blog() {
    const [activeTab, setActiveTab] = useState('all')
    const [email, setEmail] = useState('')
    const [subscribed, setSubsubscribed] = useState(false)

    const filtered = activeTab === 'all' ? posts : posts.filter(p => p.category === activeTab)

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault()
        if (email.trim() !== '') {
            if (analytics) {
                logEvent(analytics, 'generate_lead', {
                    method: 'newsletter_form',
                    email: email.trim()
                })
            }
            setSubsubscribed(true)
            setEmail('')
            setTimeout(() => setSubsubscribed(false), 5000)
        }
    }

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30, scale: 0.98 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
        exit: { opacity: 0, y: -20, scale: 0.96, transition: { duration: 0.2 } }
    }

    return (
        <section className="py-24 bg-brand-navy/10 text-white border-t border-white/5" data-purpose="insights" id="blog">
            <div className="container mx-auto px-6">
                
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">RESOURCES & INSIGHTS</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-4">
                        Latest from our <span className="text-brand-teal">Health Tech Hub</span>
                    </h2>
                    <p className="text-brand-gray max-w-2xl mx-auto">
                        Deep dives into healthcare infrastructure development, decentralized compliance, and artificial intelligence in emerging markets.
                    </p>
                </motion.div>

                {/* Filter Tabs */}
                <motion.div
                    className="flex flex-wrap justify-center gap-2 mb-16"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {categories.map(cat => (
                        <motion.button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 ${
                                activeTab === cat.id
                                    ? 'bg-brand-teal text-brand-dark shadow-[0_0_20px_rgba(0,224,184,0.35)]'
                                    : 'bg-brand-navy/60 border border-white/10 text-brand-gray hover:border-brand-teal/40 hover:text-brand-teal'
                            }`}
                        >
                            {cat.label}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Blog Grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20"
                >
                    <AnimatePresence mode="popLayout">
                        {filtered.map(post => (
                            <motion.article
                                key={post.id}
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                layout
                                className="blog-card bg-brand-navy/40 border border-white/5 rounded-3xl overflow-hidden flex flex-col h-full cursor-pointer"
                            >
                                {/* Featured Illustration / Image Container */}
                                <div className="blog-image-container aspect-[16/9] w-full bg-brand-dark">
                                    <div className="blog-image-zoom w-full h-full flex items-center justify-center">
                                        {post.illustration}
                                    </div>
                                    <span className="absolute top-4 left-4 text-[9px] uppercase tracking-widest font-extrabold px-3 py-1 rounded bg-brand-dark/80 text-brand-teal border border-brand-teal/20 backdrop-blur-sm">
                                        {post.categoryLabel}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    {/* Date & Read Time */}
                                    <div className="flex items-center gap-4 text-[10px] text-brand-gray font-bold uppercase tracking-wider mb-4">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5 text-brand-teal" /> {post.date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5 text-brand-teal" /> {post.readTime}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-display text-white mb-3 hover:text-brand-teal transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="text-sm text-brand-gray leading-relaxed mb-6 flex-1 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    {/* Author & Read More */}
                                    <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-brand-dark"
                                                style={{ backgroundColor: post.author.color }}
                                            >
                                                {post.author.initials}
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-white">{post.author.name}</p>
                                                <p className="text-[9px] text-brand-gray">{post.author.role}</p>
                                            </div>
                                        </div>
                                        <span className="text-brand-teal group-hover:translate-x-1.5 transition-transform duration-300 flex items-center gap-1 text-xs font-bold">
                                            Read <ArrowRight className="w-3 h-3" />
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Newsletter Subscribe */}
                <motion.div
                    className="max-w-4xl mx-auto bg-gradient-to-br from-brand-navy/60 to-brand-dark border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-brand-teal/5 rounded-full blur-[80px] -translate-y-1/2 pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-md text-left">
                            <span className="text-[9px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-3 inline-block">WelliNotes Newsletter</span>
                            <h3 className="text-2xl md:text-3xl font-display mb-2">Subscribe to our dispatch</h3>
                            <p className="text-sm text-brand-gray leading-relaxed">
                                Get monthly insights, field reports from our clinical pilots, and the latest healthcare regulation updates straight to your inbox.
                            </p>
                        </div>

                        <div className="w-full md:w-auto flex-shrink-0 min-w-[320px]">
                            {subscribed ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex items-center gap-3 bg-brand-teal/10 border border-brand-teal/30 p-4 rounded-xl text-brand-teal text-sm font-bold"
                                >
                                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                                    <span>Awesome! You've been subscribed.</span>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                                    <div className="relative flex-1">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-gray" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your professional email"
                                            required
                                            className="blog-newsletter-input w-full bg-brand-dark/80 border border-white/10 rounded-full py-3.5 pl-11 pr-4 text-sm text-white placeholder-brand-gray outline-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="bg-brand-teal text-brand-dark font-bold px-6 py-3.5 rounded-full text-sm hover:bg-white transition-all shadow-[0_4px_20px_rgba(0,224,184,0.15)] flex-shrink-0"
                                    >
                                        Subscribe
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    )
}
