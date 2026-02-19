"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Line } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight, Github, Mail } from "lucide-react";
import Link from "next/link";

function Network({ count = 100 }) {
    const points = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            // Spread points in a sphere-like distribution or random box
            const r = 10;
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);
            p[i * 3] = x;
            p[i * 3 + 1] = y;
            p[i * 3 + 2] = z;
        }
        return p;
    }, [count]);

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points positions={points} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#22d3ee"
                    size={0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
            {/* We could add lines here but calculating connections in real-time is expensive without optimized shaders or pre-calculation. 
          For a "neural network" look, we can use a LineSegments simplified approach or just floating nodes for now to ensure performance. 
          Let's stick to floating nodes with a subtle rotation for performance. */}
        </group>
    );
}

function GridBackground() {
    // A subtle moving grid or connections
    const ref = useRef<THREE.Points>(null);
    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={new Float32Array(500 * 3).map(() => (Math.random() - 0.5) * 20)} stride={3} frustumCulled={false}>
                <PointMaterial transparent color="#3b82f6" size={0.03} sizeAttenuation={true} depthWrite={false} opacity={0.6} />
            </Points>
        </group>
    )

}


export function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#020617] to-[#0f172a]">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                    <ambientLight intensity={0.5} />
                    <GridBackground />
                </Canvas>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0f172a]/90 pointer-events-none" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 flex flex-col items-start justify-center h-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl"
                >
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-blue-400 font-medium tracking-wide mb-4 text-lg"
                    >
                        0→1 Product Builder
                    </motion.h2>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
                        Building Logic <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-500">
                            Solving Real Problems
                        </span>
                    </h1>

                    <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                        I craft scalable AI systems and intuitive products for Healthcare & E-commerce using Next.js, Python, and Agentic AI.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="#work"
                            className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center gap-2 transition-all hover:scale-105 shadow-lg shadow-blue-900/20"
                        >
                            View Case Studies
                            <ArrowRight size={18} />
                        </Link>
                        <Link
                            href="#contact"
                            className="px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 text-white font-medium transition-all hover:scale-105"
                        >
                            Contact Me
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <ChevronDown className="text-blue-400" />
                </motion.div>
            </motion.div>
        </section>
    );
}
