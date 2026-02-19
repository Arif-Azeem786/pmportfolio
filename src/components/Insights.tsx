"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const posts = [
    {
        title: "The Agentic Future",
        category: "AI & Systems",
        excerpt: "How autonomous agents will reshape product development workflows.",
        date: "Feb 2026",
        link: "#",
    },
    {
        title: "Deconstructing Checkout",
        category: "Product Teardown",
        excerpt: "Analysis of highly converting checkout flows in Indian e-commerce.",
        date: "Jan 2026",
        link: "#",
    },
    {
        title: "My Journey to Product",
        category: "Learning",
        excerpt: "Transitioning from engineering to product building: Lessons learned.",
        date: "Dec 2025",
        link: "#",
    },
];

export function Insights() {
    return (
        <section id="insights" className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">Insights</h2>
                        <div className="h-1 w-12 bg-blue-500 rounded-full" />
                    </div>
                    <a href="#" className="hidden md:flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                        View all posts <ArrowUpRight size={16} />
                    </a>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <motion.a
                            key={idx}
                            href={post.link}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group block p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                    {post.category}
                                </span>
                                <span className="text-xs text-gray-500">{post.date}</span>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                                {post.title}
                            </h3>

                            <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center gap-2 text-sm text-blue-400 font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                                Read more <ArrowUpRight size={16} />
                            </div>
                        </motion.a>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a href="#" className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                        View all posts <ArrowUpRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
}
