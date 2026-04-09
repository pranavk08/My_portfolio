"use client";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#0a0a0c] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Education */}
        <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">Education</h2>
          
          <div className="flex flex-col sm:flex-row gap-6 bg-zinc-900 border border-white/5 rounded-3xl p-8 shadow-2xl relative group hover:border-white/10 transition-colors">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap size={32} className="text-blue-500" />
              </div>
              <div>
                  <h3 className="text-2xl font-semibold mb-2 text-white">B.E. Computer Science Engineering</h3>
                  <h4 className="text-lg text-zinc-400 font-light mb-6">
                      Angadi Institute of Technology and Management
                  </h4>
                  <div className="inline-flex px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-300">
                      CGPA: 7.5 / 10
                  </div>
              </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">Certifications</h2>
          
          <div className="space-y-4">
              {[
                  "NPTEL – Joy of Computing Using Python",
                  "NPTEL – Python for Data Science",
                  "TATA GenAI Data Analytics Simulation"
              ].map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-zinc-900/50 border border-white/5 rounded-2xl p-5 hover:bg-zinc-800 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                          <Award size={20} />
                      </div>
                      <span className="text-zinc-300 font-light text-lg">{cert}</span>
                  </div>
              ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
