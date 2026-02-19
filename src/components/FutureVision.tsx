"use client";

import { motion } from "framer-motion";
import { Ambulance, MapPin, Activity, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export function FutureVision() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            {/* Background Map Effect */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(circle at center, #3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Future Vision</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Applying AI and agentic systems to solve critical real-world problems.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-block px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-medium text-sm">
                            Ambulance-Tech Startup Vision
                        </div>

                        <h3 className="text-3xl font-bold text-white">
                            Emergency Response <br />
                            <span className="text-blue-500">Reimagined with AI</span>
                        </h3>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                                    <Clock className="text-red-400" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white">The Problem</h4>
                                    <p className="text-gray-400">Emergency response delays in India lead to critical loss of life during the golden hour.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="text-blue-400" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white">The Solution</h4>
                                    <p className="text-gray-400">AI-based real-time ambulance routing + hospital coordination network.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                                    <Activity className="text-green-400" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white">North Star Metric</h4>
                                    <p className="text-gray-400">Time to patient stabilization.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Illustration / Graphic */}
                    <div className="relative h-[400px] bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-white/10 p-8 flex items-center justify-center overflow-hidden group">
                        <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />

                        {/* Animated Elements */}
                        {mounted && (
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="relative z-10 w-32 h-32 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/30"
                            >
                                <Ambulance size={48} className="text-blue-400" />
                                {/* Ripple Effect */}
                                <div className="absolute inset-0 rounded-full border border-blue-500/30 animate-ping opacity-20" />
                            </motion.div>
                        )}

                        {/* Connecting Lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                            <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
                            <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
                            <line x1="50%" y1="50%" x2="30%" y2="80%" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
                        </svg>

                        {/* Floating Nodes */}
                        {mounted && (
                            <>
                                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-[20%] left-[20%] p-3 bg-gray-800 rounded-lg border border-gray-700">
                                    <Activity size={16} className="text-green-400" />
                                </motion.div>
                                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute bottom-[20%] right-[30%] p-3 bg-gray-800 rounded-lg border border-gray-700">
                                    <MapPin size={16} className="text-red-400" />
                                </motion.div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
