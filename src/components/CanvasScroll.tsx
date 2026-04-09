"use client";
import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, motion } from "framer-motion";

const frameCount = 26;
const currentFrame = (index: number) => 
  `/sequence/ezgif-frame-${String(index).padStart(3, "0")}.png`;

export default function CanvasScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
            loadedCount++;
            if (loadedCount === frameCount) {
                setImages(loadedImages);
                const canvas = canvasRef.current;
                const context = canvas?.getContext("2d");
                if (context && canvas && loadedImages[0]) {
                     renderImage(canvas, context, loadedImages[0]);
                }
            }
        };
        loadedImages.push(img);
    }
  }, []);

  const renderImage = (canvas: HTMLCanvasElement, context: CanvasRenderingContext2D, img: HTMLImageElement) => {
    if (typeof window === "undefined") return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Scale logic to preserve aspect ratio, centering the image (object-fit: cover)
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;
    
    const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(latest * frameCount)
    );

    const canvas = canvasRef.current;
    if (canvas) {
        const context = canvas.getContext("2d");
        const imgToRender = images[frameIndex];
        if (context && imgToRender) {
             requestAnimationFrame(() => renderImage(canvas, context, imgToRender));
        }
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (images.length === 0) return;
      const latest = scrollYProgress.get();
      const frameIndex = Math.min(frameCount - 1, Math.floor(latest * frameCount));
      const canvas = canvasRef.current;
      if (canvas && images[frameIndex]) {
          const context = canvas.getContext("2d");
          if (context) {
              requestAnimationFrame(() => renderImage(canvas, context, images[frameIndex]));
          }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="h-[150vh] w-full bg-[#0a0a0c] relative" id="hero">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-[100dvh] object-cover z-0" />
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        
        {/* Bottom smooth fade to eliminate hard scroll cut */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0a0c] to-transparent z-10" />

        {/* Overlay Content */}
        <div className="relative z-20 flex flex-col items-center justify-center pointer-events-auto h-full px-4 text-center max-w-4xl mx-auto space-y-8 pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-white text-5xl md:text-7xl font-extrabold tracking-tight mb-4 drop-shadow-2xl font-inter">
                Pranav Kamble
              </h1>
              <h2 className="text-blue-400 text-xl md:text-2xl font-medium tracking-wide font-inter">
                Java Full Stack Developer | AI/ML Enthusiast
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-6 text-zinc-300 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed"
            >
              Final-year Computer Science Engineering student passionate about building scalable backend systems and AI-powered applications.
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 1 }}
               className="flex flex-col sm:flex-row items-center gap-4 mt-8"
            >
                <a href="https://github.com/pranavk08" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105 backdrop-blur-md min-w-[160px]">
                    GitHub
                </a>
                <a href="https://www.linkedin.com/in/pranav-kamble-a29560255" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105 backdrop-blur-md hover:border-white/40 min-w-[160px]">
                    LinkedIn
                </a>
                <a href="#contact" className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3 rounded-full font-medium transition-all transform hover:scale-105 backdrop-blur-md hover:border-white/40 min-w-[160px]">
                    Contact
                </a>
            </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 z-20 text-white/50 flex flex-col items-center"
        >
          <span className="text-sm font-light tracking-widest uppercase mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
        </motion.div>
      </div>
    </div>
  );
}
