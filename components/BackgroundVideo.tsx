"use client";

import React, { useState, useRef, useEffect } from "react";

interface BackgroundVideoProps {
  src?: string;
  noOverlay?: boolean;
}

export default function BackgroundVideo({ src = "/arkaplan.mp4", noOverlay = false }: BackgroundVideoProps) {
  const [videoFallback, setVideoFallback] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setVideoFallback(true);
      return;
    }

    setVideoFallback(false);

    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setVideoFallback(true);
        });
      }
    }
  }, [src]);

  return (
    <>
      {/* 1. Sıcak Sarımsı Altın Arka Plan (Video yüklenirken veya oynatılamazsa görünür) */}
      <div 
        className={`amber-dark-backdrop ${videoFallback ? "active" : ""}`} 
        aria-hidden="true" 
      />

      {/* 2. Sürekli Döngüde Oynayan Sinematik Arka Plan Videosu */}
      {!videoFallback && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onError={() => setVideoFallback(true)}
          className="video-bg"
          aria-hidden="true"
        />
      )}

      {/* 3. Şık Karartma / Atmosfer Katmanı */}
      {!noOverlay && (
        <div 
          className={`video-overlay ${videoFallback ? "overlay-amber-tint" : ""}`} 
          aria-hidden="true" 
        />
      )}
    </>
  );
}

