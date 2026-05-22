import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Loader2 } from 'lucide-react'
import { db, analytics } from '../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { logEvent } from 'firebase/analytics'

interface ContactModalProps {
    isOpen: boolean
    onClose: () => void
    defaultType: 'demo' | 'pilot' | 'partnership' | 'general'
}

export default function ContactModal({ isOpen, onClose, defaultType }: ContactModalProps) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [orgName, setOrgName] = useState('')
    const [role, setRole] = useState('')
    const [requestType, setRequestType] = useState(defaultType)
    const [message, setMessage] = useState('')
    
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [error, setError] = useState('')

    // Reset form when defaultType or open status changes
    useEffect(() => {
        if (isOpen) {
            setRequestType(defaultType)
            setIsSuccess(false)
            setError('')
            setName('')
            setEmail('')
            setOrgName('')
            setRole('')
            setMessage('')
        }
    }, [isOpen, defaultType])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!name || !email || !orgName) {
            setError('Please fill in all required fields.')
            return
        }

        setIsSubmitting(true)
        setError('')

        try {
            // Write lead to Firestore
            await addDoc(collection(db, 'leads'), {
                name: name.trim(),
                email: email.trim(),
                organization: orgName.trim(),
                role: role.trim(),
                requestType: requestType,
                message: message.trim(),
                timestamp: serverTimestamp()
            })

            // Track conversion event in Analytics
            if (analytics) {
                logEvent(analytics, 'generate_lead', {
                    method: 'contact_modal',
                    request_type: requestType,
                    org_name: orgName.trim(),
                    role: role.trim()
                })
            }

            setIsSuccess(true)
        } catch (err) {
            console.error('Error submitting form to Firestore:', err)
            setError('Something went wrong. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-brand-dark/85 backdrop-blur-md"
                    />

                    {/* Modal Panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 15 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="bg-brand-navy border border-white/10 rounded-[32px] p-6 md:p-10 w-full max-w-lg relative overflow-hidden shadow-2xl z-10 text-white"
                    >
                        {/* Glow ambient */}
                        <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none" />

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-brand-gray hover:text-white transition-colors p-1 rounded-full hover:bg-white/5"
                            aria-label="Close modal"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {isSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center text-center py-10"
                            >
                                <motion.div
                                    initial={{ scale: 0, rotate: -45 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                                >
                                    <CheckCircle className="w-16 h-16 text-brand-teal mb-6" />
                                </motion.div>
                                <h3 className="text-2xl font-display mb-4">Request Submitted!</h3>
                                <p className="text-sm text-brand-gray leading-relaxed max-w-sm">
                                    Thank you for reaching out. Our health infrastructure specialists will contact you at <span className="text-white font-bold">{email}</span> within 24 hours.
                                </p>
                                <button
                                    onClick={onClose}
                                    className="mt-8 bg-brand-teal text-brand-dark font-bold px-8 py-3 rounded-full text-xs hover:bg-white transition-all shadow-[0_4px_20px_rgba(0,224,184,0.15)]"
                                >
                                    Close Window
                                </button>
                            </motion.div>
                        ) : (
                            <div>
                                <div className="mb-6">
                                    <span className="text-[9px] uppercase tracking-widest font-extrabold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-3 inline-block">
                                        Partner with Wellinovate
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-display leading-tight">Start a conversation</h3>
                                    <p className="text-xs text-brand-gray mt-1">
                                        Tell us about your organization and how we can support your health ecosystem.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    {error && (
                                        <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
                                            {error}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-wider mb-1">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                                placeholder="e.g. John Doe"
                                                className="w-full bg-brand-dark/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-brand-gray outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-wider mb-1">
                                                Work Email *
                                            </label>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                                placeholder="e.g. name@clinic.org"
                                                className="w-full bg-brand-dark/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-brand-gray outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-wider mb-1">
                                                Organization *
                                            </label>
                                            <input
                                                type="text"
                                                value={orgName}
                                                onChange={(e) => setOrgName(e.target.value)}
                                                required
                                                placeholder="e.g. Apex Health Clinic"
                                                className="w-full bg-brand-dark/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-brand-gray outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-wider mb-1">
                                                Role / Job Title
                                            </label>
                                            <input
                                                type="text"
                                                value={role}
                                                onChange={(e) => setRole(e.target.value)}
                                                placeholder="e.g. Medical Director"
                                                className="w-full bg-brand-dark/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-brand-gray outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-wider mb-1">
                                            Request Type
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={requestType}
                                                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setRequestType(e.target.value as 'demo' | 'pilot' | 'partnership' | 'general')}
                                                className="w-full bg-brand-dark/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all appearance-none cursor-pointer"
                                            >
                                                <option value="demo">Request a Demo (Guided Walkthrough)</option>
                                                <option value="pilot">Start a Pilot (Clinic / Pharmacy Network)</option>
                                                <option value="partnership">Partner / Integrate (API / White-label)</option>
                                                <option value="general">General Inquiry</option>
                                            </select>
                                            <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-brand-gray">
                                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-brand-gray uppercase tracking-wider mb-1">
                                            Use-case Details / Message
                                        </label>
                                        <textarea
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                            placeholder="Tell us briefly about your program, clinic capacity, or integration goals..."
                                            className="w-full bg-brand-dark/60 border border-white/10 rounded-xl py-3 px-4 text-xs text-white placeholder-brand-gray outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal transition-all resize-none h-20"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-brand-teal text-brand-dark font-bold py-3.5 rounded-xl text-xs hover:bg-white transition-all shadow-[0_4px_25px_rgba(0,224,184,0.15)] flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" /> Submitting Request...
                                            </>
                                        ) : (
                                            'Submit Request'
                                        )}
                                    </button>
                                </form>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
