"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ChevronUp, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

type CaseStudy = {
    id: string;
    title: string;
    category: string;
    role: string;
    problem: string;
    solution: string;
    results: { label: string; value: string; trend: "up" | "down" }[];
    impact: string;
    keyFeatures: string[];
    techStack: string[];
    process: string;
    challenges: string;
    learnings: string;
    color: string;
    chartData: { label: string; before: number; after: number }[];
    image?: string;
};

const caseStudies: CaseStudy[] = [
    {
        id: "edison-kart",
        title: "Edison Kart",
        category: "E-commerce Growth",
        role: "Product Developer",
        problem: "High cart abandonment (62%) and low conversion (2.1%) due to friction.",
        solution: "Simplified checkout (4 steps → 2 steps), added OTP auth, improved retry UX.",
        keyFeatures: [
            "One-Tap OTP Login",
            "Guest Checkout Mode",
            "Auto-Address Detection",
            "Smart Payment Retries"
        ],
        techStack: ["React", "Node.js", "Stripe API", "Firebase Auth", "Redis"],
        process: "Conducted user interviews with 15 dropped-off users to identify friction points. Prototyped a single-page checkout flow and A/B tested it against the multi-page version.",
        challenges: "Integrating legacy inventory systems with the new real-time stock checker without causing latency spikes during peak traffic.",
        learnings: "Reducing friction isn't just about removing steps; it's about providing confidence at every step (e.g., clear pricing, security badges).",
        results: [
            { label: "Conversion Rate", value: "2.1% → 2.8%", trend: "up" },
            { label: "Cart Abandonment", value: "62% → 49%", trend: "down" },
            { label: "Payment Success", value: "88% → 94%", trend: "up" },
        ],
        impact: "Security vs friction balance achieved with OTP login.",
        color: "from-blue-500 to-indigo-600",
        chartData: [
            { label: "Generic Conv.", before: 2.1, after: 2.8 },
        ],
        image: "/edison-kart.png"
    },
    {
        id: "women-wellness",
        title: "Women Wellness",
        category: "HealthTech AI",
        role: "Product Developer Intern",
        problem: "Low weekly retention (31%) in PCOS monitoring app.",
        solution: "Integrated AI symptom trend prediction and personalized reminders.",
        keyFeatures: [
            "Cycle Prediction Engine",
            "Symptom Logger Chatbot",
            "Daily Wellness Score",
            "Community Forum"
        ],
        techStack: ["Python", "TensorFlow Lite", "React Native", "MongoDB"],
        process: "Analyzed 3 months of usage logs to find drop-off patterns. Hypothesized that users forgot to log symptoms, leading to inaccurate predictions.",
        challenges: "Balancing model accuracy with privacy concerns. Ensured all sensitive health data was processed on-device where possible.",
        learnings: "In health apps, trust is the primary retention driver. Explaining 'why' a prediction was made increased user logging frequency.",
        results: [
            { label: "Retention", value: "31% → 46%", trend: "up" },
            { label: "Logging Freq", value: "2x Increase", trend: "up" },
        ],
        impact: "Prediction accuracy trade-off accepted for explainability.",
        color: "from-pink-500 to-rose-600",
        chartData: [
            { label: "Retention", before: 31, after: 46 }
        ],
        image: "/women-wellness.png"
    },
    {
        id: "connectify",
        title: "Connectify",
        category: "Remote Work Tool",
        role: "Builder",
        problem: "No fair participation tracking in remote team meetings.",
        solution: "Built engagement scoring model with privacy-first tracking.",
        keyFeatures: [
            "Real-time Speaking Time",
            "Silence Detection",
            "Engagement Heatmap",
            "Meeting Summary Bot"
        ],
        techStack: ["WebRTC", "Socket.io", "Next.js", "PostgreSQL"],
        process: "Observed 10 remote standups. Noticed quiet members were often interrupted. Designed a non-intrusive 'speaking time' visualizer.",
        challenges: "Accurately distinguishing between active speaking and background noise without recording audio content for privacy.",
        learnings: "Gamification in enterprise tools works best when it's collaborative (team score) rather than competitive (individual score).",
        results: [
            { label: "Manual Effort", value: "-70% Reduced", trend: "down" }
        ],
        impact: "Automated engagement tracking without privacy invasion.",
        color: "from-emerald-500 to-teal-600",
        chartData: [
            { label: "Effort", before: 100, after: 30 }
        ],
        image: "/connectify.png"
    },
];

export function Work() {
    const [expandedId, setExpandedId] = useState<string | null>(null);

    return (
        <section id="work" className="py-24 bg-zinc-950 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Selected Case Studies</h2>
                    <div className="h-1 w-20 bg-blue-500 rounded-full" />
                </motion.div>

                <div className="grid gap-8">
                    {caseStudies.map((study) => (
                        <motion.div
                            key={study.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5 }}
                            className={cn(
                                "group relative border border-white/10 bg-white/5 rounded-2xl overflow-hidden transition-all duration-500",
                                expandedId === study.id ? "ring-2 ring-blue-500/50 bg-white/10" : "hover:border-white/20"
                            )}
                        >
                            <div
                                className="p-8 cursor-pointer"
                                onClick={() => setExpandedId(expandedId === study.id ? null : study.id)}
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${study.color} text-white mb-3`}>
                                            {study.category}
                                        </span>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                                            {study.title}
                                        </h3>
                                        <p className="text-gray-400 mt-1">{study.role}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm text-gray-500 hidden md:inline-block">
                                            {expandedId === study.id ? "Collapse" : "Expand details"}
                                        </span>
                                        <div className="bg-white/10 p-2 rounded-full text-white transition-transform duration-300">
                                            {expandedId === study.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <AnimatePresence>
                                {expandedId === study.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-8 pb-8 pt-0 border-t border-white/10 mt-2">
                                            {study.image && (
                                                <div className="relative w-full h-64 mt-6 rounded-xl overflow-hidden border border-white/10 group-image">
                                                    <img
                                                        src={study.image}
                                                        alt={study.title}
                                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                                </div>
                                            )}
                                            {/* Main Content Grid */}
                                            <div className="grid md:grid-cols-2 gap-8 mt-6">
                                                {/* Left Column: Problem, Solution, Process */}
                                                <div className="space-y-8">
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Problem</h4>
                                                        <p className="text-gray-400 leading-relaxed">{study.problem}</p>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Solution</h4>
                                                        <p className="text-gray-400 leading-relaxed">{study.solution}</p>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Process & Methodology</h4>
                                                        <p className="text-gray-400 leading-relaxed text-sm bg-white/5 p-4 rounded-lg border border-white/5">
                                                            {study.process}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Challenges Overcome</h4>
                                                        <p className="text-gray-400 leading-relaxed text-sm">
                                                            {study.challenges}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Right Column: Metrics, Features, Tech Stack */}
                                                <div className="space-y-8">
                                                    {/* Metrics Box */}
                                                    <div className="bg-black/40 rounded-xl p-6 border border-white/5">
                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                                                            <Activity size={16} className="text-blue-400" /> Impact Metrics
                                                        </h4>

                                                        <div className="mb-6 space-y-3">
                                                            {study.results.map((res, idx) => (
                                                                <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                                                                    <span className="text-gray-400 text-sm">{res.label}</span>
                                                                    <span className={cn(
                                                                        "font-bold text-lg",
                                                                        res.trend === "up" ? "text-green-400" : "text-blue-400"
                                                                    )}>
                                                                        {res.value}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>

                                                        {/* Impact Visualization */}
                                                        <div className="mt-8">
                                                            <h5 className="text-xs text-gray-500 uppercase tracking-wider mb-4">Before vs After</h5>
                                                            <div className="relative bg-white/5 border border-white/10 rounded-xl p-6">
                                                                <div className="flex items-center justify-between gap-4">
                                                                    <div className="flex-1 flex flex-col items-center justify-center text-center opacity-70">
                                                                        <span className="text-gray-500 text-xs uppercase tracking-wider mb-2">Before</span>
                                                                        <span className="text-3xl font-bold text-gray-400">{study.chartData[0].before}</span>
                                                                        <span className="text-xs text-gray-500 mt-1">{study.chartData[0].label}</span>
                                                                    </div>
                                                                    <div className="flex-shrink-0 text-blue-500">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                                                                    </div>
                                                                    <div className="flex-1 flex flex-col items-center justify-center text-center relative">
                                                                        <div className={`absolute inset-0 bg-gradient-to-br ${study.color} blur-xl opacity-20`} />
                                                                        <span className="text-blue-300 text-xs uppercase tracking-wider mb-2 font-semibold">After</span>
                                                                        <span className="text-4xl font-bold text-white relative z-10">{study.chartData[0].after}</span>
                                                                        <span className="text-xs text-blue-200/70 mt-1 relative z-10">{study.chartData[0].label}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Key Features & Tech Stack */}
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Key Features</h4>
                                                        <ul className="grid grid-cols-2 gap-2 mb-6">
                                                            {study.keyFeatures.map((feature, i) => (
                                                                <li key={i} className="text-xs text-gray-400 flex items-center gap-2">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> {feature}
                                                                </li>
                                                            ))}
                                                        </ul>

                                                        <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Tech Stack</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {study.techStack.map((tech, i) => (
                                                                <span key={i} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-400">
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Footer Note */}
                                            <div className="mt-8 pt-6 border-t border-white/5">
                                                <p className="text-gray-500 text-sm italic text-center">"{study.learnings}"</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div >
        </section >
    );
}
