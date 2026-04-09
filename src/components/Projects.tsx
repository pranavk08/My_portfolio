"use client";
import React from "react";
import { motion } from "framer-motion";

const projectsData = [
  {
    tag: "AI / ML",
    title: "AI-Based Self Driving Vehicle System",
    description: "Built advanced lane detection and object detection utilizing YOLO. Engineered accurate depth estimation protocols and a rigorous safety scoring system.",
    borderStr: "border-t-[#00B4D8]",
    delay: 0.15
  },
  {
    tag: "Machine Learning",
    title: "Email / SMS Spam Classifier",
    description: "Developed a rapid machine learning spam detection model achieving verified 97% accuracy. Deployed the interactive web interface dynamically using Streamlit.",
    borderStr: "border-t-[#FF5E5E]",
    delay: 0.3
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#0a0a0c] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">Insights & <span className="text-zinc-500">Projects</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            {projectsData.map((project, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: project.delay }}
                    className={`bg-[#131315] rounded-3xl p-10 pb-12 border border-white/5 border-t-2 ${project.borderStr} hover:-translate-y-2 transition-transform duration-300 flex flex-col justify-between shadow-2xl relative overflow-hidden`}
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <div className="relative z-10">
                        <div className="flex justify-between items-center mb-8">
                            <span className="px-4 py-1.5 bg-white/5 rounded-full text-xs text-zinc-300 font-semibold tracking-wider border border-white/10 uppercase">
                                {project.tag}
                            </span>
                        </div>
                        <h3 className="text-3xl font-bold mb-5 leading-snug">
                            {project.title}
                        </h3>
                        <p className="text-zinc-400 font-light text-base leading-relaxed mb-10">
                            {project.description}
                        </p>
                    </div>

                    <a href="#" className="text-sm font-semibold tracking-widest uppercase text-white hover:text-zinc-300 transition-colors flex items-center gap-2 mt-auto relative z-10">
                        View Details <span>&rarr;</span>
                    </a>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
