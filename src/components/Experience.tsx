"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0a0a0c] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="relative border-l border-zinc-800 pl-8 ml-4 pointer-events-none"
        >
            <div className="absolute w-4 h-4 bg-[#0a0a0c] border-2 border-blue-500 rounded-full -left-[9px] top-1"></div>
            <div className="mb-2 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="text-2xl font-bold text-white">Java Full Stack Developer Intern</h3>
                <span className="px-4 py-1.5 rounded-full border border-zinc-700 bg-zinc-800/50 text-sm font-medium text-zinc-300">
                    Feb 2026
                </span>
            </div>
            <h4 className="text-lg text-blue-400 font-medium mb-6">Echobrains (Dextris)</h4>
            
            <ul className="space-y-4 text-zinc-400 font-light leading-relaxed list-disc list-inside">
                <li>Built backend modules using Core Java and OOP.</li>
                <li>Worked with MySQL database operations.</li>
                <li>Implemented exception handling and multithreading.</li>
                <li>Currently learning Spring Boot for robust REST APIs.</li>
            </ul>
        </motion.div>

      </div>
    </section>
  );
}
