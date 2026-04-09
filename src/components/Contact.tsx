"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#09090b] text-white relative flex items-center justify-center min-h-[80vh]">
      <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Side */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Let&apos;s work<br/>together.
          </h2>
          <p className="text-zinc-400 font-light text-lg mb-10 max-w-md leading-relaxed">
            I&apos;m currently available for full-time opportunities and interesting freelance projects. If you have a project that needs some creative touch, I&apos;d love to hear about it.
          </p>
          
          <div className="flex flex-col gap-6 mb-10">
            <a href="mailto:pranavkamble346@gmail.com" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900/50 hover:bg-zinc-800 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <span className="font-medium text-sm">pranavkamble346@gmail.com</span>
            </a>
            <a href="tel:8748960515" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900/50 hover:bg-zinc-800 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 
              </div>
              <span className="font-medium text-sm">+91 8748960515</span>
            </a>
          </div>

          <div className="flex items-center gap-4 mb-10">
            {/* Social Orbs */}
            {[
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>, link: "https://github.com/pranavk08" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>, link: "https://www.linkedin.com/in/pranav-kamble-a29560255" }
            ].map((social, idx) => (
                <a key={idx} href={social.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900/50 hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white">
                    {social.icon}
                </a>
            ))}
          </div>
          
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.7, delay: 0.2 }}
           className="bg-[#111113] border border-white/5 rounded-3xl p-8 md:p-10 shadow-2xl relative"
        >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2 ml-1">Name</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl px-4 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors" />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2 ml-1">Email</label>
                    <input type="email" placeholder="john@example.com" className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl px-4 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors" />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2 ml-1">Message</label>
                    <textarea rows={4} placeholder="Tell me about your project..." className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl px-4 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold text-lg hover:opacity-90 transition-opacity drop-shadow-md">
                    Send Message
                </button>
            </form>
        </motion.div>

      </div>
    </section>
  );
}
