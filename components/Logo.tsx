
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = 40 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="top-gradient" x1="50" y1="20" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="left-gradient" x1="30" y1="40" x2="60" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="right-gradient" x1="70" y1="40" x2="50" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EC4899" />
          <stop offset="1" stopColor="#DB2777" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
          <feOffset dx="1" dy="1" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.2" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      <g filter="url(#shadow)">
        {/* Top Segment */}
        <path d="M50 20L72 54L50 68L28 54L50 20Z" fill="url(#top-gradient)" />
        <path d="M50 20L62 48L50 54L38 48L50 20Z" fill="white" fillOpacity="0.2" />
        
        {/* Left Segment */}
        <path d="M28 54L15 75L50 95L50 68L28 54Z" fill="url(#left-gradient)" />
        <path d="M28 54L35 70L50 78L50 68L28 54Z" fill="white" fillOpacity="0.1" />
        
        {/* Right Segment */}
        <path d="M72 54L85 75L50 95L50 68L72 54Z" fill="url(#right-gradient)" />
        <path d="M72 54L65 70L50 78L50 68L72 54Z" fill="black" fillOpacity="0.1" />
      </g>
    </svg>
  );
};

export const AffiniorWordmark: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`font-bold font-display tracking-tight ${className}`}>
    Affin<span className="text-slate-900">i</span>
    <span className="relative">
      o
      <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-pink-500 rounded-full" />
    </span>
    r
  </span>
);
