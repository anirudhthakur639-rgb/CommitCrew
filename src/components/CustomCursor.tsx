"use client";

import React, { useEffect, useState, useRef } from "react";

type CursorMode = "default" | "pointer" | "text";

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const [mode, setMode] = useState<CursorMode>("default");
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  const pointerRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const trailPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    // Only activate custom cursor on devices with a fine pointer (mouse/trackpad)
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Zero-lag direct DOM positioning for the precision pointer tip
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        trailPos.current = { x: e.clientX, y: e.clientY };
        setIsVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const isText = !!target.closest("input[type='text'], input:not([type]), textarea, [contenteditable='true'], pre, code");
        const isInteractive = !!target.closest("button, a, label, select, summary, [role='button'], [role='tab'], .pixel-btn, .cursor-pointer");

        if (isInteractive) {
          setMode("pointer");
        } else if (isText) {
          setMode("text");
        } else {
          setMode("default");
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 420);
    };

    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };
    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Buttery 60/120fps lerp loop for the trailing tactical reticle
    const animateTrail = () => {
      trailPos.current.x += (mousePos.current.x - trailPos.current.x) * 0.24;
      trailPos.current.y += (mousePos.current.y - trailPos.current.y) * 0.24;

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailPos.current.x}px, ${trailPos.current.y}px, 0)`;
      }

      requestRef.current = requestAnimationFrame(animateTrail);
    };

    requestRef.current = requestAnimationFrame(animateTrail);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (!isVisible) return null;

  const accentColor =
    isClicked ? "#ef476f" : mode === "pointer" ? "#ffd166" : mode === "text" ? "#00f5d4" : "#06d6a0";

  return (
    <>
      {/* Trailing Tactical Reticle / Target Lock */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] will-change-transform"
        style={{
          transform: `translate3d(${trailPos.current.x}px, ${trailPos.current.y}px, 0)`,
        }}
      >
        <div
          className={`relative transition-[width,height,margin,border-color,opacity,transform] duration-150 ease-out ${
            mode === "pointer"
              ? "w-10 h-10 -ml-5 -mt-5 rotate-45"
              : mode === "text"
              ? "w-5 h-7 -ml-2.5 -mt-3.5"
              : "w-7 h-7 -ml-3.5 -mt-3.5"
          } ${isClicked ? "scale-75" : "scale-100"}`}
        >
          {/* 4 Pixel Corner Brackets */}
          <span
            className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 transition-colors duration-150"
            style={{ borderColor: accentColor, filter: `drop-shadow(0 0 4px ${accentColor})` }}
          />
          <span
            className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-colors duration-150"
            style={{ borderColor: accentColor, filter: `drop-shadow(0 0 4px ${accentColor})` }}
          />
          <span
            className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-colors duration-150"
            style={{ borderColor: accentColor, filter: `drop-shadow(0 0 4px ${accentColor})` }}
          />
          <span
            className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 transition-colors duration-150"
            style={{ borderColor: accentColor, filter: `drop-shadow(0 0 4px ${accentColor})` }}
          />
        </div>
      </div>

      {/* Zero-Lag Precision Pixel Pointer Tip (Exact Hotspot at 0,0) */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000] will-change-transform"
        style={{
          transform: `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`,
        }}
      >
        {mode === "text" ? (
          /* Neon Terminal Caret I-Beam */
          <div className="-ml-1.5 -mt-3 flex flex-col items-center">
            <div className="w-3 h-0.5 bg-[#00f5d4] shadow-[0_0_6px_#00f5d4]" />
            <div className="w-0.5 h-5 bg-[#00f5d4] shadow-[0_0_8px_#00f5d4]" />
            <div className="w-3 h-0.5 bg-[#00f5d4] shadow-[0_0_6px_#00f5d4]" />
          </div>
        ) : (
          /* Crisp 8-Bit Cyber Arrow Pointer */
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={`transition-transform duration-100 ease-out origin-top-left ${
              isClicked ? "scale-90" : mode === "pointer" ? "scale-110" : "scale-100"
            }`}
            style={{
              filter: `drop-shadow(0 0 6px ${accentColor}) drop-shadow(2px 2px 0px #000000)`,
            }}
          >
            {/* Outer dark shadow outline + Crisp geometric pixel pointer */}
            <path
              d="M2 2L9 20L12.2 13.4L19 10.2L2 2Z"
              fill="#090814"
              stroke={accentColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner bright tip & core accent */}
            <path
              d="M4.2 4.2L9.2 16.5L11.3 12.1L15.7 10L4.2 4.2Z"
              fill={mode === "pointer" ? "#ffd166" : "#06d6a0"}
              fillOpacity={mode === "pointer" ? "0.95" : "0.28"}
            />
            {/* Precision white pixel spark at exact pointer tip */}
            <rect x="2" y="2" width="2.2" height="2.2" fill="#ffffff" />
          </svg>
        )}
      </div>

      {/* Pixel Click Impact Sparks */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="fixed top-0 left-0 pointer-events-none z-[9999]"
          style={{ transform: `translate3d(${burst.x}px, ${burst.y}px, 0)` }}
        >
          <span className="cursor-spark-tl" />
          <span className="cursor-spark-tr" />
          <span className="cursor-spark-bl" />
          <span className="cursor-spark-br" />
        </div>
      ))}
    </>
  );
};
