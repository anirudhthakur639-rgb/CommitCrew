"use client";

import React from "react";

interface CodeQuestLogoProps {
  className?: string;
}

/**
 * Brand-new CodeQuest Arcade Emblem
 * Combines a chamfered cyber shield, anti-clockwise orbital tech ring,
 * crisp neon code brackets < >, and a faceted Golden Quest Gem core.
 */
export const CodeQuestLogo: React.FC<CodeQuestLogoProps> = ({
  className = "w-9 h-9",
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Subtle Ambient Core Backdrop */}
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="#06d6a0"
        fillOpacity="0.06"
        className="transition-all duration-300 group-hover:fill-opacity-20"
      />

      {/* Anti-Clockwise Rotating Segmented Orbital Ring */}
      <g
        className="animate-spin-reverse group-hover:animate-spin-reverse-fast"
        style={{ transformOrigin: "32px 32px" }}
      >
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="#06d6a0"
          strokeWidth="1.75"
          strokeDasharray="34 22.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
          className="transition-all duration-300 group-hover:stroke-[#ffd166] group-hover:stroke-opacity-95"
        />
        {/* 3 Orbital Tech Nodes */}
        <circle cx="32" cy="5" r="2" fill="#ffd166" />
        <circle cx="8.6" cy="45.5" r="2" fill="#06d6a0" />
        <circle cx="55.4" cy="45.5" r="2" fill="#00f5d4" />
      </g>

      {/* Left Code Bracket < */}
      <path
        d="M17.5 19L6.5 32L17.5 45L20.5 42L12.5 32L20.5 22L17.5 19Z"
        fill="#06d6a0"
        stroke="#090814"
        strokeWidth="1"
        strokeLinejoin="round"
        className="transition-all duration-200 group-hover:fill-[#00f5d4]"
      />
      {/* Crisp Edge Highlight on Left Bracket */}
      <path
        d="M17.5 20.5L8.2 32"
        stroke="#b8ffef"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Right Code Bracket > */}
      <path
        d="M46.5 19L57.5 32L46.5 45L43.5 42L51.5 32L43.5 22L46.5 19Z"
        fill="#06d6a0"
        stroke="#090814"
        strokeWidth="1"
        strokeLinejoin="round"
        className="transition-all duration-200 group-hover:fill-[#00f5d4]"
      />
      {/* Crisp Edge Highlight on Right Bracket */}
      <path
        d="M46.5 20.5L55.8 32"
        stroke="#b8ffef"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Faceted Golden Quest Gem Core */}
      <g className="transition-transform duration-200 group-hover:scale-110" style={{ transformOrigin: "32px 32px" }}>
        {/* Top-Left Light Facet */}
        <polygon points="32,18 22.5,32 32,32" fill="#fff3b0" />
        {/* Top-Right Bright Gold Facet */}
        <polygon points="32,18 41.5,32 32,32" fill="#ffd166" />
        {/* Bottom-Left Warm Gold Facet */}
        <polygon points="22.5,32 32,32 32,46" fill="#f7a93b" />
        {/* Bottom-Right Deep Amber Facet */}
        <polygon points="41.5,32 32,46 32,32" fill="#ff8906" />
        {/* Gem Crisp Outline */}
        <polygon
          points="32,18 41.5,32 32,46 22.5,32"
          stroke="#090814"
          strokeWidth="1.4"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Inner White Sparkle Core */}
        <polygon points="32,26 35,32 32,38 29,32" fill="#ffffff" fillOpacity="0.9" />
      </g>
    </svg>
  );
};
