"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="pt-8 pb-24 bg-[#0a0a0c] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between">
        
        {/* Left Side: Photo */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
           className="w-full md:w-1/2 flex justify-center mb-12 md:mb-0 relative"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-600/20 rounded-[3rem] blur-3xl mix-blend-screen scale-110"></div>
            <div className="w-64 h-80 md:w-96 md:h-[30rem] rounded-[2rem] overflow-hidden bg-zinc-800 relative z-10 border border-white/10 shadow-2xl">
                <img 
                  src="/profile.jpeg" 
                  alt="Pranav Kamble" 
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
            </div>
        </motion.div>

        {/* Right Side: Text */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="w-full md:w-1/2 md:pl-16 text-center md:text-left"
        >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-8">
                About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Me.</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed font-light mb-6">
                Final-year Computer Science Engineering student with hands-on experience in Java Full Stack development and Python-based AI/ML projects. 
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed font-light">
                Skilled in Core Java, OOP, Multithreading, and MySQL. Currently learning Spring Boot to build robust RESTful backend services and deploying intelligent models.
            </p>
        </motion.div>

      </div>
    </section>
  );
}
