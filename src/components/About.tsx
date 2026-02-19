"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const interests = [
    "AI-first products",
    "Agentic systems",
    "Growth & product strategy",
    "Healthcare innovation",
];

export function About() {
    return (
        <section id="about" className="py-24 bg-black relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="mb-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                About Me
                            </h2>
                            <div className="h-1 w-20 bg-blue-500 rounded-full" />
                        </div>

                        <div className="text-lg text-gray-300 leading-relaxed space-y-6">
                            <p>
                                I build products from <span className="text-white font-semibold">0→1</span> with a strong focus on user problems, metrics, and scalable systems.
                            </p>

                            <p>
                                Currently functioning as a <span className="text-blue-400">Product Developer at Edison Kart</span> (E-commerce startup), where I optimize funnels and payment flows.
                                Previously, I built AI-driven healthcare systems at <span className="text-blue-400">SETV Healthcare Technologies</span>.
                            </p>

                            <p className="border-l-4 border-blue-500 pl-4 italic text-gray-400">
                                Selected by TCS & Accenture for my technical acumen.
                            </p>
                        </div>

                        <div className="pt-4">
                            <h3 className="text-xl font-semibold text-white mb-4">Deep Interest In:</h3>
                            <div className="flex flex-wrap gap-3">
                                {interests.map((interest, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-300 hover:bg-white/10 transition-colors cursor-default"
                                    >
                                        {interest}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Profile Image with Glow Effect */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative flex justify-center md:justify-end"
                    >
                        <div className="relative w-72 h-80 md:w-80 md:h-96 group">
                            {/* Glowing Background Layers */}
                            <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500" />

                            {/* Image Container */}
                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 group-hover:border-blue-500/50 transition-colors duration-300 bg-zinc-900 shadow-2xl">
                                <img
                                    src="/profile-new.jpg"
                                    alt="Arif Azeem"
                                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                                />

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -bottom-6 -left-6 bg-zinc-900/90 backdrop-blur-md px-6 py-3 rounded-xl border border-white/10 shadow-xl flex items-center gap-3"
                            >
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-sm font-medium text-white">Open to Work</span>
                            </motion.div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-blue-900/10 blur-[100px] rounded-full pointer-events-none" />
        </section>
    );
}
