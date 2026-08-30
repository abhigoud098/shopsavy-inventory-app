// components/TopProgressBar.js - Global Top Loading Progress Bar
"use client";

import React, { useEffect, useState, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

function ProgressContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Trigger loading animation on route changes
  useEffect(() => {
    setLoading(true);
    setProgress(30);

    const timer1 = setTimeout(() => setProgress(75), 100);
    const timer2 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 250);
    }, 200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [pathname, searchParams]);

  // Also listen for link clicks to instantly start the top progress bar
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest("a");
      if (
        target &&
        target.href &&
        target.href.startsWith(window.location.origin) &&
        !target.target &&
        !target.download &&
        target.pathname !== window.location.pathname
      ) {
        setLoading(true);
        setProgress(40);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  if (!loading && progress === 0) return null;

  return (
    <div className="top-progress-container">
      <div
        className="top-progress-bar"
        style={{
          width: `${progress}%`,
          opacity: progress === 100 ? 0 : 1,
        }}
      />
      <div className="top-progress-glow" style={{ left: `${progress}%` }} />

      <style jsx>{`
        .top-progress-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          z-index: 99999;
          pointer-events: none;
        }

        .top-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4, #10b981);
          transition: width 0.2s ease, opacity 0.25s ease 0.1s;
          box-shadow: 0 0 10px rgba(79, 70, 229, 0.7);
        }

        .top-progress-glow {
          position: absolute;
          top: 0;
          width: 80px;
          height: 100%;
          background: rgba(255, 255, 255, 0.8);
          filter: blur(3px);
          transform: translateX(-100%);
        }
      `}</style>
    </div>
  );
}

export default function TopProgressBar() {
  return (
    <Suspense fallback={null}>
      <ProgressContent />
    </Suspense>
  );
}
