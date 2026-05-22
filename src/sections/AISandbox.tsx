import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, RefreshCw, AlertCircle, FileText, UserCheck, Pill, ArrowRight, CheckCircle } from 'lucide-react'
import './AISandbox.css'
import { analytics } from '../firebase'
import { logEvent } from 'firebase/analytics'

const scenarios = [
    {
        title: 'Malaria Consultation',
        desc: 'Acute fever, chills, and body pain in Lagos clinic.',
        icon: '🦟',
        dialogue: [
            { speaker: 'Doctor', text: 'Good morning, Mrs. Ngozi. Welcome. What brings you to the clinic today?' },
            { speaker: 'Patient', text: 'Good morning, Doctor. Ah, since Tuesday, my body has been hot-hot. My head is pounding, and my body joints are just aching.' },
            { speaker: 'Doctor', text: 'I see. Have you had any shivering, vomiting, or sweating?' },
            { speaker: 'Patient', text: 'Yes, last night I was shivering so much, and I threw up the tea I drank this morning. I have no appetite at all.' },
            { speaker: 'Doctor', text: 'Okay. We need to check for malaria. I will order a rapid diagnostic test (RDT) and a blood film. We will start you on Artemether/Lumefantrine immediately.' },
        ],
        outputs: {
            soap: `### CLINICAL SOAP NOTE
**Date:** May 22, 2026

**SUBJECTIVE (S):**
- Patient (Mrs. Ngozi, female) reports acute high-grade fever starting 3 days ago (Tuesday).
- Complains of severe throbbing headache, generalized arthralgia (joint pain), and shivering/chills last night.
- Reports nausea and 1 episode of non-bilious emesis (vomiting) this morning. Denies cough or diarrhea.

**OBJECTIVE (O):**
- Temp: 38.6°C (Febrile)
- BP: 118/75 mmHg
- Pulse: 88 bpm
- General: Moderately ill-looking, alert, dehydrated.
- Abdomen: Soft, non-distended, mild general tenderness, no hepatosplenomegaly.

**ASSESSMENT (A):**
- Suspected uncomplicated Malaria.

**PLAN (P):**
1. **Diagnostics:** Order Malaria Rapid Diagnostic Test (RDT) and blood smear for malaria parasites (microscopy).
2. **Medication:** Prescribe Artemether 20mg / Lumefantrine 120mg (Coartem) tablet formulation.
3. **Follow-up:** Rehydrate with ORS. Instruct patient to return immediately if vomiting persists or if she experiences extreme weakness.`,
            summary: `### PATIENT HEALTH PLAN & SUMMARY

**What is happening:**
You have symptoms that strongly look like malaria, including fever, shivering, and headaches. We are conducting a test to confirm this.

**Your Treatment Plan:**
- **Take Malaria Medication:** You have been prescribed Artemether/Lumefantrine (common brand name Coartem). It is very important that you finish the entire 3-day dose, even if you feel better after the first day.
- **Rest and Fluids:** Drink lots of water or ORS (salts solution) to stay hydrated since you threw up this morning.
- **When to come back:** If you cannot keep food or medicine down, or if you feel extremely weak, please come back to the clinic immediately.`,
            prescription: `### RX & REFERRALS

**PRESCRIPTIONS:**
1. **Artemether 20mg / Lumefantrine 120mg (Coartem)**
   - **Dosage:** Take 4 tablets immediately, followed by 4 tablets after 8 hours, then 4 tablets twice daily for the next 2 days (Total: 24 tablets).
   - **Route:** Oral (PO).
   - **Note:** Take with fatty food or milk to help absorption.
   
2. **Paracetamol 500mg**
   - **Dosage:** Take 2 tablets every 6 hours as needed for fever and joint pain (maximum 3 days).
   - **Route:** Oral (PO).

**LAB REQUESTS:**
- Malaria Rapid Diagnostic Test (RDT)
- Blood Film for Malaria Parasites (MPS)`
        }
    },
    {
        title: 'Hypertension Follow-up',
        desc: 'Routine compliance and lifestyle review in Abuja.',
        icon: '❤️',
        dialogue: [
            { speaker: 'Doctor', text: 'Hello, Mr. Ibrahim. Let\'s check your blood pressure today. Have you been taking your Amlodipine daily?' },
            { speaker: 'Patient', text: 'To be honest, Doctor, sometimes I forget. Especially when I travel. And my neck has been feeling stiff lately.' },
            { speaker: 'Doctor', text: 'I see. Your BP is 152/96, which is high. Skipping doses is dangerous as it increases your risk of stroke. How is your diet?' },
            { speaker: 'Patient', text: 'I try, but I still eat seasoned beef and processed foods. The salt is hard to cut out.' },
            { speaker: 'Doctor', text: 'We must control this. I want you to set an alarm for your meds. I\'ll increase Amlodipine to 10mg and add a low-salt dietary plan.' },
        ],
        outputs: {
            soap: `### CLINICAL SOAP NOTE
**Date:** May 22, 2026

**SUBJECTIVE (S):**
- Patient (Mr. Ibrahim, male) presents for routine hypertension follow-up.
- Admits to poor medication compliance, frequently forgetting doses, especially during travel.
- Reports occasional posterior neck stiffness. Denies chest pain, shortness of breath, or headache.

**OBJECTIVE (O):**
- BP: 152/96 mmHg (Stage 2 Hypertension)
- Pulse: 72 bpm
- Weight: 94 kg (BMI: 30.6, Obese)
- Cardiovascular: S1, S2 regular, no murmurs.
- Extremities: No pedal edema.

**ASSESSMENT (A):**
- Uncontrolled Stage 2 Essential Hypertension secondary to poor medication adherence.

**PLAN (P):**
1. **Medication Adjustments:** Adjust Amlodipine dose from 5mg to 10mg daily.
2. **Patient Counseling:** Extensive counseling on compliance. Patient agreed to use a smartphone reminder alarm.
3. **Lifestyle:** Low-sodium diet (under 2g daily), daily walking for 30 minutes.
4. **Follow-up:** Check BP in 2 weeks.`,
            summary: `### PATIENT HEALTH PLAN & SUMMARY

**What is happening:**
Your blood pressure today was 152/96, which is too high. This is mostly because you have been skipping your daily dose of blood pressure medicine.

**Your Treatment Plan:**
- **Daily Medication:** Your Amlodipine dosage is increased to 10mg. You must take this tablet *every single day* at the same time. Setting a phone alarm will help you remember.
- **Diet Changes:** Cut down on salt, seasoned beef, and processed foods. Use natural herbs for flavor instead of bouillon cubes.
- **Activity:** Walk for 30 minutes every day.
- **Check-up:** Please return to the clinic in 2 weeks to test your blood pressure again and see if the new dose is working.`,
            prescription: `### RX & REFERRALS

**PRESCRIPTIONS:**
1. **Amlodipine 10mg**
   - **Dosage:** 1 tablet daily in the morning.
   - **Route:** Oral (PO).
   - **Quantity:** 30-day supply (30 tablets).
   - **Note:** Take with or without food. Monitor for any ankle swelling.

**REFERRALS & SCHEDULING:**
- Refer to Clinical Nutritionist for personalized low-sodium meal planning.
- Schedule blood pressure monitoring visit for June 5, 2026.`
        }
    },
    {
        title: 'Antenatal Visit (24 Weeks)',
        desc: 'Routine second-trimester screening and counseling.',
        icon: '👶',
        dialogue: [
            { speaker: 'Doctor', text: 'Hello, Fatima. How is the pregnancy going? Are you feeling the baby move?' },
            { speaker: 'Patient', text: 'Yes, Doctor, the baby kicks a lot now, especially in the evening. But my legs get swollen if I stand too long, and I get tired easily.' },
            { speaker: 'Doctor', text: 'Fetal movement is a great sign. Swelling is common, but we will test your urine for protein today. Have you taken your iron supplements?' },
            { speaker: 'Patient', text: 'Yes, I take the iron tablets with orange juice every morning. But sometimes they constrict my stomach.' },
            { speaker: 'Doctor', text: 'Good. Your blood pressure is normal at 110/70. Keep up the iron; we will add a stool softener if needed, and make sure to rest.' },
        ],
        outputs: {
            soap: `### CLINICAL SOAP NOTE
**Date:** May 22, 2026

**SUBJECTIVE (S):**
- Patient (Fatima, G2P1, 24 weeks gestation) presents for routine antenatal care.
- Reports active fetal movement (kicking, especially PM).
- Complains of mild bilateral lower limb edema after standing and easy fatigability.
- Notes mild constipation associated with prenatal iron supplements.

**OBJECTIVE (O):**
- BP: 110/70 mmHg (Normotensive)
- Weight: 72 kg (Stable weight gain)
- Symphysis-Fundal Height (SFH): 24 cm (Appropriate for gestational age)
- Urine Dipstick: Negative for protein/glucose.
- Edema: 1+ pitting pedal edema, symmetrical.

**ASSESSMENT (A):**
- Symmetrical 24-week intrauterine pregnancy, progressing normally.
- Mild pregnancy-associated pedal edema & iron-induced constipation.

**PLAN (P):**
1. **Monitoring:** Continue tracking baby kicks. Regular antenatal visits.
2. **Lifestyle:** Avoid prolonged standing. Elevate legs above heart level when resting.
3. **Supplements:** Continue prenatal vitamins, Iron, and Folic acid daily.
4. **Constipation:** Increase dietary fiber and hydration.`,
            summary: `### PATIENT HEALTH PLAN & SUMMARY

**What is happening:**
Your pregnancy is progressing beautifully at 24 weeks. The baby is active and kicking, which is excellent. Your blood pressure is perfect.

**Managing Your Symptoms:**
- **Swollen Legs:** Symmetrical leg swelling is normal. Avoid standing for long hours. When sitting or lying down, prop up your feet with pillows.
- **Supplement Compliance:** Keep taking your daily iron and folic acid supplements. To help with the constipation, drink more water and eat high-fiber foods like vegetables, oats, and fruit.

**Next Visit:**
- Schedule your next prenatal check-up in 4 weeks.`,
            prescription: `### RX & REFERRALS

**CONTINUING THERAPY:**
1. **Ferrous Sulfate 200mg + Folic Acid 400mcg**
   - **Dosage:** 1 tablet daily in the morning with water or juice.
   
2. **Calcium Carbonate 500mg**
   - **Dosage:** 1 tablet daily with lunch.

**DIAGNOSTICS & SCREENING:**
- Gestational Diabetes Screening: Schedule oral glucose tolerance test (OGTT) before the next visit.`
        }
    }
]

export default function AISandbox() {
    const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0)
    const [stage, setStage] = useState<'idle' | 'recording' | 'processing' | 'done'>('idle')
    const [visibleDialogue, setVisibleDialogue] = useState<{ speaker: string; text: string }[]>([])
    const [activeTab, setActiveTab] = useState<'soap' | 'summary' | 'prescription'>('soap')
    const [progress, setProgress] = useState(0)
    const [processingMsg, setProcessingMsg] = useState('')

    const transcriptEndRef = useRef<HTMLDivElement>(null)
    const currentScenario = scenarios[selectedScenarioIdx]

    // Auto-scroll transcript when lines are added
    useEffect(() => {
        transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [visibleDialogue])

    const startSimulation = () => {
        // Log event to Analytics
        if (analytics) {
            logEvent(analytics, 'use_ai_scribe', {
                scenario: currentScenario.title,
                index: selectedScenarioIdx
            })
        }

        setStage('recording')
        setVisibleDialogue([])
        setProgress(0)
        
        let currentLine = 0
        const interval = setInterval(() => {
            if (currentLine < currentScenario.dialogue.length) {
                setVisibleDialogue(prev => [...prev, currentScenario.dialogue[currentLine]])
                currentLine++
            } else {
                clearInterval(interval)
                // Start processing stage
                setStage('processing')
                runProcessingSequence()
            }
        }, 2200)
    }

    const runProcessingSequence = () => {
        setProcessingMsg('Analyzing clinician audio waves...')
        
        let p = 0
        const interval = setInterval(() => {
            p += 5
            setProgress(p)

            if (p === 30) {
                setProcessingMsg('Translating accent and clinical terms...')
            } else if (p === 60) {
                setProcessingMsg('Formatting medical SOAP structure...')
            } else if (p === 85) {
                setProcessingMsg('Generating patient plan and prescriptions...')
            } else if (p >= 100) {
                clearInterval(interval)
                setStage('done')
            }
        }, 150)
    }

    const resetSimulation = () => {
        setStage('idle')
        setVisibleDialogue([])
        setProgress(0)
    }

    return (
        <section className="py-24 bg-brand-navy/20 text-white border-b border-white/5 relative overflow-hidden" id="sandbox">
            <div className="absolute top-1/2 left-1/2 w-[50rem] h-[50rem] bg-brand-teal/5 rounded-full blur-[140px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            
            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-brand-teal bg-brand-teal/10 px-3 py-1 rounded-full mb-4 inline-block">LIVE SANDBOX</span>
                    <h2 className="text-4xl md:text-5xl font-display mb-4">
                        Test Drive <span className="text-brand-teal">WelliMate AI</span> Scribe
                    </h2>
                    <p className="text-brand-gray max-w-2xl mx-auto text-sm md:text-base">
                        Experience how our speech-to-text medical model translates clinical dialogue into structured EHR summaries, SOAP notes, and patient advice.
                    </p>
                </div>

                {/* Scenario Selectors */}
                <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-3xl mx-auto">
                    {scenarios.map((sc, idx) => (
                        <button
                            key={idx}
                            disabled={stage === 'recording' || stage === 'processing'}
                            onClick={() => {
                                setSelectedScenarioIdx(idx)
                                resetSimulation()
                            }}
                            className={`p-4 rounded-2xl text-left border flex items-center gap-4 transition-all duration-300 flex-1 min-w-[240px] ${
                                selectedScenarioIdx === idx
                                    ? 'bg-brand-teal/10 border-brand-teal text-white shadow-[0_0_20px_rgba(0,224,184,0.15)]'
                                    : 'bg-brand-navy/40 border-white/5 text-brand-gray hover:border-white/20 hover:text-white'
                            } disabled:opacity-40 disabled:cursor-not-allowed`}
                        >
                            <span className="text-2xl">{sc.icon}</span>
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wide">{sc.title}</h4>
                                <p className="text-[10px] text-brand-gray mt-0.5 line-clamp-1">{sc.desc}</p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Sandbox Layout */}
                <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
                    
                    {/* Left Column: Scribe Panel */}
                    <div className="lg:col-span-5 bg-brand-navy/40 border border-white/10 rounded-[32px] p-6 md:p-8 flex flex-col justify-between min-h-[460px] relative overflow-hidden backdrop-blur-md">
                        
                        {/* Interactive Scribe View */}
                        {stage === 'idle' && (
                            <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="relative cursor-pointer mb-6"
                                    onClick={startSimulation}
                                >
                                    <div className="w-20 h-20 bg-brand-teal rounded-full flex items-center justify-center text-brand-dark shadow-[0_0_35px_rgba(0,224,184,0.3)]">
                                        <Mic className="w-8 h-8" />
                                    </div>
                                    <div className="mic-ripple" />
                                </motion.div>
                                <h3 className="text-lg font-bold mb-2">Ready to scribe</h3>
                                <p className="text-xs text-brand-gray max-w-xs leading-relaxed">
                                    Click the microphone to simulate a patient consultation recording for <strong className="text-white">{currentScenario.title}</strong>.
                                </p>
                            </div>
                        )}

                        {(stage === 'recording' || stage === 'processing' || stage === 'done') && (
                            <div className="flex-1 flex flex-col justify-between h-full">
                                {/* Recording Status Row */}
                                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2.5 h-2.5 rounded-full ${
                                            stage === 'recording' ? 'bg-red-500 animate-pulse' : stage === 'processing' ? 'bg-brand-teal animate-spin' : 'bg-green-500'
                                        }`} />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gray">
                                            {stage === 'recording' ? 'Consultation Recording...' : stage === 'processing' ? 'Processing Engine...' : 'Transcription Done'}
                                        </span>
                                    </div>
                                    
                                    {(stage === 'processing' || stage === 'done') && (
                                        <button
                                            onClick={resetSimulation}
                                            className="text-[10px] flex items-center gap-1 text-brand-gray hover:text-brand-teal transition-colors"
                                        >
                                            <RefreshCw className="w-3 h-3" /> Reset
                                        </button>
                                    )}
                                </div>

                                {/* Active Sound Visualizer */}
                                {stage === 'recording' && (
                                    <div className="visualizer-container mb-4">
                                        {[...Array(12)].map((_, i) => (
                                            <div key={i} className="visualizer-bar active" style={{ animationDelay: `${i * 0.1}s` }} />
                                        ))}
                                    </div>
                                )}

                                {/* Transcription dialogue script */}
                                <div className="flex-1 overflow-y-auto max-h-[220px] pr-2 transcription-scroll mb-4 space-y-3">
                                    <AnimatePresence>
                                        {visibleDialogue.map((line, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.4 }}
                                                className={`p-3 rounded-xl text-xs leading-relaxed ${
                                                    line.speaker === 'Doctor'
                                                        ? 'bg-brand-teal/5 border border-brand-teal/10 text-brand-teal self-start'
                                                        : 'bg-white/5 border border-white/5 text-white'
                                                }`}
                                            >
                                                <strong>{line.speaker}: </strong> {line.text}
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                    <div ref={transcriptEndRef} />
                                </div>

                                {/* Processing Status UI */}
                                {stage === 'processing' && (
                                    <div className="border-t border-white/5 pt-4">
                                        <div className="flex justify-between text-[10px] text-brand-gray font-bold mb-1">
                                            <span>{processingMsg}</span>
                                            <span>{progress}%</span>
                                        </div>
                                        <div className="w-full bg-brand-dark/50 rounded-full h-1.5 overflow-hidden">
                                            <motion.div
                                                className="bg-brand-teal h-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${progress}%` }}
                                                transition={{ duration: 0.1 }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Completion status */}
                                {stage === 'done' && (
                                    <div className="bg-brand-teal/5 border border-brand-teal/20 p-3 rounded-2xl flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                                        <div>
                                            <h4 className="text-xs font-bold text-white">Summary complete</h4>
                                            <p className="text-[10px] text-brand-gray mt-0.5 leading-relaxed">
                                                AI scribe extracted clinical summaries. Check the clinical tabs on the right to review the outputs.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right Column: EHR Output Panel */}
                    <div className="lg:col-span-7 bg-brand-navy/40 border border-white/10 rounded-[32px] overflow-hidden flex flex-col min-h-[460px] backdrop-blur-md">
                        
                        {/* Tabs Navigation */}
                        <div className="flex border-b border-white/10 bg-brand-dark/30">
                            {([
                                { id: 'soap', label: 'SOAP Note', icon: <FileText className="w-3.5 h-3.5" /> },
                                { id: 'summary', label: 'Patient Plan', icon: <UserCheck className="w-3.5 h-3.5" /> },
                                { id: 'prescription', label: 'Prescription & Lab', icon: <Pill className="w-3.5 h-3.5" /> },
                            ] as const).map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex-1 py-4 px-2 text-xs font-bold flex items-center justify-center gap-2 border-b-2 transition-all cursor-pointer ${
                                        activeTab === tab.id
                                            ? 'border-brand-teal text-brand-teal bg-brand-navy/35'
                                            : 'border-transparent text-brand-gray hover:text-white'
                                    }`}
                                >
                                    {tab.icon}
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Sandbox Contents */}
                        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                            {stage !== 'done' ? (
                                <div className="flex-grow flex flex-col items-center justify-center text-center text-brand-gray py-12">
                                    <AlertCircle className="w-8 h-8 opacity-40 mb-3" />
                                    <p className="text-xs max-w-xs leading-relaxed">
                                        Run the consultation scribe simulator on the left to review EHR SOAP notes and patient instructions here.
                                    </p>
                                </div>
                            ) : (
                                <div className="flex-1 flex flex-col justify-between">
                                    <motion.div
                                        key={activeTab}
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="text-xs leading-relaxed text-brand-gray font-mono whitespace-pre-wrap flex-grow overflow-y-auto max-h-[300px]"
                                    >
                                        {activeTab === 'soap' && (
                                            <div className="prose-editor">
                                                {currentScenario.outputs.soap.split('\n').map((para, pIdx) => {
                                                    if (para.startsWith('###')) return <h3 key={pIdx} className="text-sm font-bold text-white mb-3 mt-4 first:mt-0 font-display">{para.replace('### ', '')}</h3>
                                                    if (para.startsWith('**')) {
                                                        const match = para.match(/\*\*(.*?)\*\*(.*)/)
                                                        if (match) return <p key={pIdx} className="mb-2"><strong className="text-brand-teal font-sans uppercase tracking-wider text-[10px] block mt-3">{match[1]}</strong>{match[2]}</p>
                                                    }
                                                    if (para.startsWith('-')) return <li key={pIdx} className="ml-4 list-disc mb-1">{para.replace('- ', '')}</li>
                                                    if (para.match(/^\d+\./)) return <li key={pIdx} className="ml-4 list-decimal mb-1">{para.replace(/^\d+\.\s*/, '')}</li>
                                                    return <p key={pIdx} className="mb-2">{para}</p>
                                                })}
                                            </div>
                                        )}
                                        {activeTab === 'summary' && (
                                            <div className="prose-editor text-white font-sans">
                                                {currentScenario.outputs.summary.split('\n').map((para, pIdx) => {
                                                    if (para.startsWith('###')) return <h3 key={pIdx} className="text-sm font-bold text-brand-teal mb-3 font-display">{para.replace('### ', '')}</h3>
                                                    if (para.startsWith('**')) {
                                                        const match = para.match(/\*\*(.*?)\*\*(.*)/)
                                                        if (match) return <div key={pIdx} className="mb-4 mt-3"><h4 className="font-bold text-white text-xs mb-1">{match[1]}</h4><p className="text-brand-gray text-xs">{match[2]}</p></div>
                                                    }
                                                    if (para.startsWith('-')) return <li key={pIdx} className="ml-4 list-disc mb-1 text-brand-gray text-xs">{para.replace('- ', '')}</li>
                                                    return <p key={pIdx} className="mb-2 text-brand-gray text-xs">{para}</p>
                                                })}
                                            </div>
                                        )}
                                        {activeTab === 'prescription' && (
                                            <div className="prose-editor font-mono">
                                                {currentScenario.outputs.prescription.split('\n').map((para, pIdx) => {
                                                    if (para.startsWith('###')) return <h3 key={pIdx} className="text-sm font-bold text-white mb-3 font-display">{para.replace('### ', '')}</h3>
                                                    if (para.startsWith('**')) return <h4 key={pIdx} className="text-brand-teal font-sans font-bold text-[10px] tracking-wider uppercase mt-4 mb-2 first:mt-0">{para.replace(/\*\*/g, '')}</h4>
                                                    if (para.startsWith('-')) return <li key={pIdx} className="ml-4 list-disc mb-1">{para.replace('- ', '')}</li>
                                                    if (para.match(/^\d+\./)) return <div key={pIdx} className="pl-4 border-l border-white/10 mb-3"><strong className="text-white block text-xs font-sans mb-1">{para}</strong></div>
                                                    return <p key={pIdx} className="mb-2">{para}</p>
                                                })}
                                            </div>
                                        )}
                                    </motion.div>

                                    {/* Action Integration note */}
                                    <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                                        <span className="text-[10px] text-brand-gray">Integration Output: FHIR-compliant JSON</span>
                                        <a href="#contact" className="text-[10px] text-brand-teal hover:underline font-bold flex items-center gap-1">
                                            Integrate with EMR <ArrowRight className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
