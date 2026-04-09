"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Dock() {
  const tabs = [
    { name: "H", id: "#hero" },
    { name: "S", id: "#skills" },
    { name: "P", id: "#projects" },
    { name: "C", id: "#contact" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-4 px-6 py-3 bg-[#111113]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
        {tabs.map((tab, idx) => (
            <a 
                key={idx}
                href={tab.id}
                className="text-xs font-semibold text-zinc-400 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all tracking-widest"
            >
                {tab.name}
            </a>
        ))}
      </div>
    </motion.div>
  );
}
