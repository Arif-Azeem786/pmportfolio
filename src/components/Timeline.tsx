"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";

export function Timeline() {
    return (
        <section id="experience" className="py-24 bg-black relative">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16">

                    {/* Experience Column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="mb-12 flex items-center gap-3"
                        >
                            <Briefcase className="text-blue-500" size={28} />
                            <h2 className="text-3xl font-bold text-white">Experience</h2>
                        </motion.div>

                        <div className="border-l-2 border-white/10 ml-3 space-y-12 pl-8 relative">
                            {/* Item 1 */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-black bg-blue-500" />
                                <span className="text-sm text-blue-400 font-mono mb-2 block">Present</span>
                                <h3 className="text-xl font-bold text-white">Product Developer</h3>
                                <p className="text-gray-400 mb-2">Edison Kart</p>
                                <ul className="list-disc list-outside ml-4 text-gray-500 text-sm space-y-1">
                                    <li>Checkout optimization & Funnel analysis</li>
                                    <li>Payment integration & UX improvements</li>
                                </ul>
                            </motion.div>

                            {/* Item 2 */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-black bg-gray-600" />
                                <span className="text-sm text-gray-500 font-mono mb-2 block">Previous</span>
                                <h3 className="text-xl font-bold text-white">Product Developer Intern</h3>
                                <p className="text-gray-400 mb-2">SETV Healthcare Technologies</p>
                                <ul className="list-disc list-outside ml-4 text-gray-500 text-sm space-y-1">
                                    <li>Women Wellness module (PCOS)</li>
                                    <li>AI integration & HLD/LLD contribution</li>
                                </ul>
                            </motion.div>

                            {/* Item 3 */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-black bg-gray-700" />
                                <span className="text-sm text-gray-500 font-mono mb-2 block">Selected By</span>
                                <h3 className="text-xl font-bold text-white">TCS & Accenture</h3>
                                <p className="text-gray-500 text-sm mt-1">Recognized for technical excellence and problem-solving skills.</p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Education Column */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="mb-12 flex items-center gap-3"
                        >
                            <GraduationCap className="text-purple-500" size={28} />
                            <h2 className="text-3xl font-bold text-white">Education</h2>
                        </motion.div>

                        <div className="border-l-2 border-white/10 ml-3 space-y-12 pl-8 relative">
                            {/* B.Tech */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-black bg-purple-500" />
                                <span className="text-sm text-purple-400 font-mono mb-2 block">2022 - 2026</span>
                                <h3 className="text-xl font-bold text-white">B.Tech – Computer Science Engineering</h3>
                                <p className="text-gray-400">Srinivasa Ramanujan Institute of Technology</p>
                                <p className="text-gray-500 text-sm mt-1">Grade: 88%</p>
                            </motion.div>

                            {/* Intermediate */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-black bg-purple-500" />
                                <span className="text-sm text-purple-400 font-mono mb-2 block">2020 - 2022</span>
                                <h3 className="text-xl font-bold text-white">Intermediate (MPC)</h3>
                                <p className="text-gray-400">Narayana Junior College</p>
                                <p className="text-gray-500 text-sm mt-1">Grade: 91.9%</p>
                            </motion.div>

                            {/* SSC */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-black bg-purple-500" />
                                <span className="text-sm text-purple-400 font-mono mb-2 block">2020</span>
                                <h3 className="text-xl font-bold text-white">Secondary School Certificate (SSC)</h3>
                                <p className="text-gray-400">Bhashyam Public School</p>
                                <p className="text-gray-500 text-sm mt-1">Grade: 100%</p>
                            </motion.div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
