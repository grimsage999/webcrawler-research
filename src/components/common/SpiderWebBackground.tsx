
import React from "react";

interface SpiderWebBackgroundProps {
  className?: string;
}

const SpiderWebBackground: React.FC<SpiderWebBackgroundProps> = ({ className }) => {
  return (
    <div className={`spider-web-container ${className || ""}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 1000"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Center of web */}
        <circle cx="500" cy="500" r="10" fill="currentColor" className="animate-pulse" />
        
        {/* Web rings */}
        {[50, 100, 150, 200, 250, 300, 350, 400, 450].map((radius, i) => (
          <circle
            key={`ring-${i}`}
            cx="500"
            cy="500"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity={1 - radius/500}
            className="spider-web-strand"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
        
        {/* Radial strands */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 22.5) * Math.PI / 180;
          const x2 = 500 + Math.cos(angle) * 500;
          const y2 = 500 + Math.sin(angle) * 500;
          
          return (
            <line
              key={`strand-${i}`}
              x1="500"
              y1="500"
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1"
              className="spider-web-strand"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          );
        })}
        
        {/* Random connecting strands */}
        {Array.from({ length: 20 }).map((_, i) => {
          const r1 = 100 + Math.random() * 300;
          const r2 = 100 + Math.random() * 300;
          const a1 = Math.random() * Math.PI * 2;
          const a2 = Math.random() * Math.PI * 2;
          
          const x1 = 500 + Math.cos(a1) * r1;
          const y1 = 500 + Math.sin(a1) * r1;
          const x2 = 500 + Math.cos(a2) * r2;
          const y2 = 500 + Math.sin(a2) * r2;
          
          return (
            <line
              key={`connect-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.7"
              className="spider-web-strand"
              style={{ animationDelay: `${i * 0.2 + 2}s` }}
            />
          );
        })}
      </svg>
    </div>
  );
};

export default SpiderWebBackground;
