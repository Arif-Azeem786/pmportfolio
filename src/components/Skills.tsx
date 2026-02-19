"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const skillCategories = [
    {
        title: "Product Skills",
        skills: [
            "Product Strategy",
            "Roadmapping",
            "Metrics & Analytics",
            "Growth Experiments",
            "User Research",
            "A/B Testing",
        ],
        color: "bg-blue-500",
    },
    {
        title: "Technical Skills",
        skills: [
            "MERN Stack",
            "Python",
            "AI Integration",
            "REST APIs",
            "System Design",
        ],
        color: "bg-purple-500",
    },
    {
        title: "Soft Skills",
        skills: [
            "Stakeholder Communication",
            "Leadership",
            "Decision Making",
            "Cross-functional Collaboration",
        ],
        color: "bg-emerald-500",
    },
];

export function Skills() {
    return (
        <section id="skills" className="py-24 bg-zinc-950 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Skills & Expertise</h2>
                    <div className="h-1 w-20 bg-blue-500 rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="space-y-6"
                        >
                            <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                <div className={`w-2 h-8 rounded-full ${category.color}`} />
                                {category.title}
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, skillIdx) => (
                                    <motion.div
                                        key={skill}
                                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                                        className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium transition-colors cursor-default hover:text-white"
                                    >
                                        {skill}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
