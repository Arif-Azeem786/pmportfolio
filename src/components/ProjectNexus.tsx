"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Code, Rocket } from "lucide-react";

export function ProjectNexus() {
    return (
        <section className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-900/20 via-black to-blue-900/10 border border-blue-500/30 p-8 md:p-12 shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]"
                >
                    {/* Glow Effect */}
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start justify-between">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 mb-4">
                                <Rocket className="text-blue-400" size={24} />
                                <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm">Founder's Vision</span>
                            </div>

                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                                Project Nexus
                            </h2>

                            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                                Building a comprehensive platform for academic projects and AI-driven mock interviews (AI, Fullstack, Cloud).
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                <div className="flex items-center gap-3 text-gray-400">
                                    <Code className="text-blue-500" size={20} />
                                    <span>Practical Tech Education</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-400">
                                    <GraduationCap className="text-blue-500" size={20} />
                                    <span>AI-Driven Interviews</span>
                                </div>
                            </div>

                            <a
                                href="https://project-nexus-azure.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-white font-medium hover:text-blue-400 transition-colors group"
                            >
                                Explore the vision <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </a>
                        </div>

                        <div className="w-full md:w-auto flex-shrink-0 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm max-w-sm">
                            <h3 className="text-lg font-bold text-white mb-2">Our Vision</h3>
                            <p className="text-gray-400 italic">"Democratizing practical tech education for the next generation of builders."</p>
                            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                                <span className="text-sm text-gray-500">Founded 2024</span>
                                <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-300">Active Development</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
