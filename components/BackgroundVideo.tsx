"use client";

import React, { useState, useRef, useEffect } from "react";

interface BackgroundVideoProps {
  src?: string;
}

export default function BackgroundVideo({ src = "/arkaplan.mp4" }: BackgroundVideoProps) {
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setVideoEnded(true);
      return;
    }

    setVideoEnded(false);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setVideoEnded(true);
        });
      }
    }
  }, [src]);

  const markVideoFinished = () => {
    setVideoEnded(true);
  };

  const handleEnded = () => {
    markVideoFinished();
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    // Video son 0.3 saniyeye girdiğinde yumuşak kararma ve sıcak sarımsı arka plan geçişini başlat
    if (video.duration > 0 && video.currentTime >= video.duration - 0.3) {
      markVideoFinished();
    }
  };

  return (
    <>
      {/* 1. Sıcak Sarımsı Altın Arka Plan (Video bitince pürüzsüzce belirir) */}
      <div 
        className={`amber-dark-backdrop ${videoEnded ? "active" : ""}`} 
        aria-hidden="true" 
      />

      {/* 2. Sinematik Arka Plan Videosu (Bitince DOM'dan tamamen kaldırılır, GPU yormaz) */}
      {!videoEnded && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleEnded}
          onTimeUpdate={handleTimeUpdate}
          onError={markVideoFinished}
          className="video-bg"
          aria-hidden="true"
        />
      )}

      {/* 3. Şık Karartma / Atmosfer Katmanı */}
      <div 
        className={`video-overlay ${videoEnded ? "overlay-amber-tint" : ""}`} 
        aria-hidden="true" 
      />
    </>
  );
}

