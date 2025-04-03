
import React from "react";

interface SpiderLogoProps extends React.SVGProps<SVGSVGElement> {}

export const SpiderLogo: React.FC<SpiderLogoProps> = (props) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Spider body - abstract circular shape */}
      <circle cx="12" cy="12" r="4" />
      
      {/* Spider legs - abstract lines radiating from center */}
      <path d="M12 8L12 4" />
      <path d="M16 12L20 12" />
      <path d="M12 16L12 20" />
      <path d="M8 12L4 12" />
      
      {/* Diagonal legs */}
      <path d="M14.5 9.5L18 6" />
      <path d="M14.5 14.5L18 18" />
      <path d="M9.5 14.5L6 18" />
      <path d="M9.5 9.5L6 6" />
      
      {/* Additional details */}
      <circle cx="10.5" cy="10.5" r="0.5" />
      <circle cx="13.5" cy="10.5" r="0.5" />
    </svg>
  );
};
