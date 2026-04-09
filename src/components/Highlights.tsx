"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Highlights() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={targetRef} className="py-24 relative overflow-hidden bg-transparent border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center items-center">
            
            <motion.div style={{ y: y1 }} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center">
                <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-blue-400 mb-2">
                    Vision
                </span>
                <p className="text-zinc-400 font-light mt-4">
                    Pioneering intelligent solutions bridging the physical and digital.
                </p>
            </motion.div>

            <motion.div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center scale-105 border-b-blue-500/50">
                <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-blue-400 mb-2">
                    Systems
                </span>
                <p className="text-zinc-400 font-light mt-4">
                    Architecting robust, scalable backend infrastructure from bottom up.
                </p>
            </motion.div>

            <motion.div style={{ y: y2 }} className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center justify-center">
                <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-purple-400 mb-2">
                    AI x Web
                </span>
                <p className="text-zinc-400 font-light mt-4">
                    Fusing artificial intelligence with seamless modern frontend execution.
                </p>
            </motion.div>

        </div>
      </div>
    </section>
  );
}
