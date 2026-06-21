"use client";

import { useState, useEffect } from "react";
import FerrariScroll from "../components/FerrariScroll";
import Navbar from "../components/Navbar";

export default function Home() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Preload all 120 images
    const totalFrames = 120;
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameIndex = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        setLoadingProgress((loadedCount / totalFrames) * 100);
        if (loadedCount === totalFrames) {
          // Slight delay to ensure smooth transition after 100%
          setTimeout(() => {
            setIsLoaded(true);
          }, 800);
        }
      };
      img.onerror = () => {
        // Fallback in case of an error to prevent getting stuck
        loadedCount++;
        setLoadingProgress((loadedCount / totalFrames) * 100);
        if (loadedCount === totalFrames) {
          setTimeout(() => {
            setIsLoaded(true);
          }, 800);
        }
      };
    }
  }, []);

  return (
    <main className="relative bg-[#080808] min-h-screen">
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808]">
          <h1 className="text-3xl font-playfair tracking-widest uppercase text-white/90 mb-4">
            Ferrari
          </h1>
          <p className="text-sm font-inter text-white/50 tracking-widest uppercase mb-8">
            Initializing Experience
          </p>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${loadingProgress}%` }}
            ></div>
          </div>
          <p className="mt-4 text-xs font-inter text-white/30 tracking-widest">
            {Math.round(loadingProgress)}%
          </p>
        </div>
      )}

      {/* Main Experience */}
      <div
        className={`transition-opacity duration-1000 ${
          isLoaded ? "opacity-100" : "opacity-0 h-screen overflow-hidden"
        }`}
      >
        <Navbar />
        <FerrariScroll />
      </div>
    </main>
  );
}
