import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

const navLinks = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: "Who It's For", href: '#who-its-for' },
    { label: 'Impact', href: '#impact' },
    { label: 'Security', href: '#security' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Insights', href: '#blog' },
    { label: 'FAQ', href: '#faq' },
]

export default function Navbar({ onContactClick }: { onContactClick: (type: 'demo' | 'pilot' | 'partnership' | 'general') => void }) {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll, { passive: true })

        // IntersectionObserver for active section highlighting
        const sections = document.querySelectorAll('section[id]')
        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -50% 0px',
            threshold: 0,
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id)
                }
            })
        }, observerOptions)

        sections.forEach((section) => observer.observe(section))

        return () => {
            window.removeEventListener('scroll', onScroll)
            sections.forEach((section) => observer.unobserve(section))
        }
    }, [])

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a href="#" className="flex items-center space-x-3">
                    <img src="/logo.svg" alt="Wellinovate Logo" className="h-8 w-auto" />
                    <span className="text-xl font-bold tracking-tight text-white">Wellinovate</span>
                </a>

                <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
                    {navLinks.map(link => {
                        const targetId = link.href.substring(1)
                        const isActive = activeSection === targetId
                        return (
                            <a
                                key={link.label}
                                href={link.href}
                                className={`relative py-1 transition-colors duration-200 ${isActive ? 'text-brand-teal' : 'text-brand-gray hover:text-white'}`}
                            >
                                {link.label}
                                {isActive && (
                                    <motion.span
                                        layoutId="activeNavIndicator"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-teal rounded-full"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </a>
                        )
                    })}
                </div>

                <div className="hidden md:flex items-center space-x-4">
                    <button
                        onClick={() => onContactClick('pilot')}
                        className="text-sm font-medium hover:text-brand-teal transition-colors text-white cursor-pointer bg-transparent border-0"
                    >
                        Start a Pilot
                    </button>
                    <button
                        onClick={() => onContactClick('demo')}
                        className="bg-brand-teal text-brand-dark px-5 py-2 rounded-full text-sm font-bold hover:bg-white transition-all cursor-pointer border-0"
                    >
                        Request a Demo
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-md border-b border-white/10 px-6 py-4 flex flex-col space-y-4">
                    {navLinks.map(link => {
                        const targetId = link.href.substring(1)
                        const isActive = activeSection === targetId
                        return (
                            <a
                                key={link.label}
                                href={link.href}
                                className={`font-medium py-2 transition-colors ${isActive ? 'text-brand-teal' : 'text-brand-gray hover:text-brand-teal'}`}
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </a>
                        )
                    })}
                    <div className="pt-4 flex flex-col space-y-4 border-t border-white/10">
                        <button
                            onClick={() => { setMobileOpen(false); onContactClick('pilot'); }}
                            className="text-white font-medium py-2 text-left cursor-pointer bg-transparent border-0"
                        >
                            Start a Pilot
                        </button>
                        <button
                            onClick={() => { setMobileOpen(false); onContactClick('demo'); }}
                            className="bg-brand-teal text-brand-dark px-5 py-3 rounded-full text-sm font-bold text-center cursor-pointer border-0"
                        >
                            Request a Demo
                        </button>
                    </div>
                </div>
            )}
        </header>
    )
}
