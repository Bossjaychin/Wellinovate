import { Mail, Phone } from 'lucide-react'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'

const entryPoints = [
    'Clinic digitization',
    'Pharmacy network rollout',
    'NGO program management',
    'Telemedicine expansion',
    'National infrastructure deployment',
]

export default function FinalCTA({ onContactClick }: { onContactClick: (type: 'demo' | 'pilot' | 'partnership' | 'general') => void }) {

    const handleCta = (type: 'demo' | 'pilot' | 'partnership') => {
        if (analytics) {
            logEvent(analytics, 'select_promotion', {
                creative_name: 'final_cta_section',
                creative_slot: 'footer_cta',
                promotion_name: `final_cta_${type}`,
                location_id: 'contact'
            })
        }
        onContactClick(type)
    }
    return (
        <section className="py-24 bg-brand-dark" data-purpose="get-started" id="contact">
            <div className="container mx-auto px-6">
                <div className="bg-brand-navy border border-white/10 rounded-[40px] p-12 md:p-20 overflow-hidden relative">
                    <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-teal/10 rounded-full blur-[100px]"></div>
                    
                    <div className="grid md:grid-cols-2 gap-16 relative z-10">
                        <div>
                            <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal mb-6 block">GET STARTED</span>
                            <h2 className="text-4xl md:text-6xl font-display mb-10 leading-tight text-white">
                                Ready to launch healthcare <br /> <span className="text-brand-teal">that actually connects?</span>
                            </h2>
                            <p className="text-brand-gray text-lg mb-8">
                                Tell us your use case and we'll map the right entry point — clinic, program, or national scale.
                            </p>
                            
                            <div className="space-y-4 mb-10">
                                {entryPoints.map((p, i) => (
                                    <div className="flex items-center gap-3" key={i}>
                                        <div className="w-5 h-5 rounded-full border border-brand-teal/30 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-brand-teal"></div>
                                        </div>
                                        <p className="text-brand-gray text-sm">{p}</p>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="flex flex-col gap-3 text-brand-gray text-sm">
                                <a href="mailto:info@wellinovate.com" className="flex items-center gap-2 hover:text-brand-teal transition-colors w-fit">
                                    <Mail className="w-4 h-4" /> info@wellinovate.com
                                </a>
                                <a href="tel:+2348053355504" className="flex items-center gap-2 hover:text-brand-teal transition-colors w-fit">
                                    <Phone className="w-4 h-4" /> +234 8053 355 504
                                </a>
                            </div>
                        </div>

                        <div className="bg-brand-dark/50 p-8 rounded-3xl border border-white/5 h-fit">
                            <h3 className="text-xl font-bold mb-6 text-white">Start a conversation</h3>
                            <p className="text-brand-gray text-sm mb-8">Pick the option that fits your organization:</p>
                            
                            <button
                                onClick={() => handleCta('demo')}
                                className="block w-full bg-brand-teal text-brand-dark p-6 rounded-2xl font-bold mb-4 flex items-center justify-between group hover:bg-white transition-all cursor-pointer border-0 text-left"
                            >
                                <div className="text-left">
                                    <p className="text-sm">Request a Demo</p>
                                    <p className="text-[10px] opacity-70">Guided walkthrough of the full ecosystem</p>
                                </div>
                                <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
                            </button>
                            
                            <button
                                onClick={() => handleCta('pilot')}
                                className="block w-full bg-white/5 border border-white/10 text-white p-6 rounded-2xl font-bold mb-4 flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer text-left"
                            >
                                <div className="text-left">
                                    <p className="text-sm">Start a Pilot</p>
                                    <p className="text-[10px] text-brand-gray">Clinic, pharmacy network, or NGO program</p>
                                </div>
                                <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
                            </button>
                            
                            <button
                                onClick={() => handleCta('partnership')}
                                className="block w-full bg-white/5 border border-white/10 text-white p-6 rounded-2xl font-bold flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer text-left"
                            >
                                <div className="text-left">
                                    <p className="text-sm">Partner / Integrate</p>
                                    <p className="text-[10px] text-brand-gray">API access for developers or white-label</p>
                                </div>
                                <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
                            </button>
                            
                            <p className="text-center text-[10px] text-brand-gray mt-6">No commitment required. Average response time under 24 hours.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
