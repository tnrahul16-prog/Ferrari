"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 120;

export default function FerrariScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // To store loaded images
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 - 1) to frame index (1 - 120)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

  // Load images into memory for instant canvas drawing
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const numStr = i.toString().padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${numStr}.jpg`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            resolve(null);
          };
          img.onerror = () => {
            resolve(null); // Continue even if error
          };
        });
        loadedImages[i] = img;
      }
      
      imagesRef.current = loadedImages;
      setImagesLoaded(true);
    };

    loadImages();
  }, []);

  // Sync motion value to state and draw frame
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const frame = Math.round(latest);
    setCurrentFrame(frame);
    drawFrame(frame);
  });

  // Render initial frame
  useEffect(() => {
    if (imagesLoaded) {
      drawFrame(1);
    }
  }, [imagesLoaded]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrame);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentFrame, imagesLoaded]);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use window innerWidth and innerHeight for high-DPI scaling
    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const img = imagesRef.current[index];
    if (!img) return;

    // Object-cover logic to stretch full screen while maintaining aspect ratio
    const hRatio = width / img.width;
    const vRatio = height / img.height;
    const ratio = Math.max(hRatio, vRatio); 

    const centerShift_x = (width - img.width * ratio) / 2;
    const centerShift_y = (height - img.height * ratio) / 2;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  };

  return (
    <div ref={containerRef} className="h-[600vh] bg-[#080808] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#080808_100%)] opacity-80" />
        
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          style={{ width: "100%", height: "100%" }}
        />

        {/* --- NARRATIVE OVERLAYS --- */}

        {/* 1-5 frames: "Showing Ferrari logo ." (left and right) */}
        <motion.div
          className="absolute inset-0 z-20 flex justify-between items-center px-12 md:px-32 pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: currentFrame >= 1 && currentFrame <= 6 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-playfair tracking-widest text-white/90">
            SCUDERIA
          </h2>
          <h2 className="text-3xl md:text-5xl font-playfair tracking-widest text-white/90">
            FERRARI
          </h2>
        </motion.div>

        {/* 6-21 frames: "Every masterpiece begins with a single component." (Centered) */}
        <motion.div
          className="absolute inset-0 z-20 flex justify-center items-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: currentFrame >= 7 && currentFrame <= 21 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-4xl font-inter font-light tracking-wide text-white/90 text-center max-w-2xl px-6">
            Every masterpiece begins with a single component.
          </h2>
        </motion.div>

        {/* 22-40 frames: "Carbon. Steel. Engineering Excellence." (Centered) */}
        <motion.div
          className="absolute inset-0 z-20 flex justify-center items-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: currentFrame >= 22 && currentFrame <= 40 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-playfair italic text-white/90 text-center px-6">
            Carbon. Steel. <br/>
            <span className="text-white/60 text-2xl md:text-4xl not-italic font-inter uppercase tracking-[0.2em] block mt-6">Engineering Excellence.</span>
          </h2>
        </motion.div>

        {/* 41-70 frames: "Piece by piece, a legend takes shape." (Top Left to avoid center car) */}
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none p-12 md:p-32 pt-48"
          initial={{ opacity: 0, x: -50 }}
          animate={{ 
            opacity: currentFrame >= 41 && currentFrame <= 70 ? 1 : 0,
            x: currentFrame >= 41 && currentFrame <= 70 ? 0 : -50
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="max-w-md">
            <div className="h-[1px] w-12 bg-red-600 mb-6" />
            <h2 className="text-2xl md:text-3xl font-inter font-light leading-relaxed text-white/80">
              Piece by piece,<br/>a legend takes shape.
            </h2>
          </div>
        </motion.div>

        {/* 71-120 frames: "Main object(ferrari) is in the center." (Centered CTA) */}
        <motion.div
          className="absolute inset-0 z-30 flex flex-col justify-end items-center pb-24 md:pb-32 pointer-events-none"
          initial={{ opacity: 0, y: 50 }}
          animate={{ 
            opacity: currentFrame >= 71 ? 1 : 0,
            y: currentFrame >= 71 ? 0 : 50
          }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-playfair text-white/90 tracking-wider mb-8 drop-shadow-2xl">
            THE NEW V12
          </h2>
          <button className="pointer-events-auto px-8 py-3 bg-red-600 hover:bg-red-700 transition-colors text-white text-sm font-inter uppercase tracking-[0.2em]">
            Discover More
          </button>
        </motion.div>

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-12 right-12 flex flex-col items-center gap-4 z-20">
          <div className="text-[10px] uppercase tracking-widest font-inter text-white/50 rotate-90 origin-bottom mb-12">
            Scroll to discover
          </div>
          <div className="w-[1px] h-24 bg-white/10 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-red-600 origin-top"
              style={{ scaleY: scrollYProgress }}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
