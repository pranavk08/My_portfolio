"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Skills() {
    const blocks = [
        { title: "FRONTEND", desc: "Crafting performant, responsive interfaces with modern frameworks. From SPAs to micro-frontends, I deliver pixel-perfect experiences.", chips: ["React", "HTML", "CSS", "Tailwind", "Next.js"] },
        { title: "BACKEND", desc: "Designing robust APIs and microservices. From complex business logic to scalable architectures that handle heavy loads.", chips: ["Java", "Spring Boot", "Node.js", "REST APIs"] },
        { title: "TOOLS & CLOUD", desc: "Deploying and managing infrastructure confidently. Optimizing workflows for efficient and streamlined continuous delivery.", chips: ["Git", "Docker", "Linux"] }
    ];

    return (
        <section id="skills" className="py-32 bg-[#09090b] text-white relative flex items-center min-h-screen">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Side: WHAT I DO */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col justify-center"
                >
                    <h2 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
                        What <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">I Do</span>
                    </h2>
                    <p className="text-zinc-400 max-w-sm text-lg font-light leading-relaxed">
                        I am a Computer Science Engineering student passionate about building scalable, intelligent software systems and solving real-world challenges.
                    </p>
                </motion.div>

                {/* Right Side: Skill Blocks */}
                <div className="relative border-l border-zinc-800 pl-8 md:pl-12 py-8">
                    {/* Corner decor */}
                    <div className="absolute top-0 left-0 w-4 h-[1px] bg-zinc-600 -ml-[2px]"></div>
                    <div className="absolute top-0 left-0 w-[1px] h-4 bg-zinc-600 -ml-[2px]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-[1px] bg-zinc-600 -ml-[2px]"></div>
                    <div className="absolute bottom-0 left-0 w-[1px] h-4 bg-zinc-600 -ml-[2px]"></div>

                    <div className="space-y-16">
                        {blocks.map((block, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: 0.1 * idx }}
                                className="relative"
                            >
                                <h3 className="text-2xl font-bold tracking-tight mb-3 text-white">
                                    {block.title}
                                </h3>
                                <p className="text-zinc-500 font-light text-sm leading-relaxed mb-6 max-w-md">
                                    {block.desc}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {block.chips.map((chip, cIdx) => (
                                        <span key={cIdx} className="px-4 py-1.5 rounded-full border border-zinc-700 bg-zinc-800/30 text-xs font-medium text-zinc-300 backdrop-blur-sm hover:bg-zinc-700 transition-colors cursor-default">
                                            {chip}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
