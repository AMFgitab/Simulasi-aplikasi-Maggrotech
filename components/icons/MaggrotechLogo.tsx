import React from 'react';

// This SVG is a representation of the provided Maggrotech logo.
export const MaggrotechLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 320 120"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Maggrotech Logo"
    fontFamily="system-ui, sans-serif"
    fontWeight="bold"
  >
    {/* Graphic Part */}
    <g transform="translate(10, 10) scale(0.9)">
      {/* Semi-Circle */}
      <path
        d="M 95,50 A 45,45 0 1 1 50,5"
        fill="none"
        stroke="#86efac" // light green
        strokeWidth="4"
      />
      {/* Leaf */}
      <path
        d="M 95,50 Q 85,35 75,30 C 85,30 95,40 95,50 Z"
        fill="#86efac" // light green
      />

      {/* Maggot Body */}
      <g>
        <path
          d="M 70,22 C 35,22 25,70 55,90 C 75,85 90,65 85,40 C 82,28 77,22 70,22 Z"
          fill="#166534" // dark green
        />
        {/* Body Segments */}
        <path d="M 55,82 C 45,75 43,65 47,58" stroke="#052e16" strokeWidth="1.5" fill="none" />
        <path d="M 47,58 C 43,50 47,40 55,35" stroke="#052e16" strokeWidth="1.5" fill="none" />
        <path d="M 55,35 C 60,30 70,28 77,32" stroke="#052e16" strokeWidth="1.5" fill="none" />
      </g>

      {/* Circuit Pattern */}
      <g stroke="#86efac" strokeWidth="1.5" fill="#86efac">
        <path d="M 75,38 L 60,48 L 60,65 L 65,72" fill="none" />
        <path d="M 65,42 L 60,44" fill="none" />
        <path d="M 68,48 L 63,50" fill="none" />
        <path d="M 70,55 L 65,57" fill="none" />
        <path d="M 68,63 L 63,65" fill="none" />
        <circle cx="75" cy="38" r="2" />
        <circle cx="65" cy="72" r="2" />
      </g>

      {/* Head & Antennae */}
      <g>
        <circle cx="80" cy="35" r="8" fill="#166534" />
        <g stroke="#86efac" strokeWidth="2">
          {/* Antennae with wifi */}
          <path d="M 88,35 l 8, -5" fill="none" />
          <circle cx="97" cy="29" r="2.5" fill="#86efac" />
          <path d="M 97,29 A 6 6 0 0 1 102 26" fill="none" strokeWidth="1.5" />
          <path d="M 97,29 A 10 10 0 0 1 106 23" fill="none" strokeWidth="1.5" />
          
          {/* Other Antennae */}
          <path d="M 87,30 l 5, -10" fill="none" />
          <circle cx="93" cy="19" r="2.5" fill="#86efac" />
          <path d="M 83,28 l -2, -9" fill="none" />
          <circle cx="80" cy="18" r="2.5" fill="#86efac" />
        </g>
      </g>
      
      {/* Connector from body to leaf */}
      <g stroke="#86efac" strokeWidth="3" fill="#86efac">
        <path d="M 75,65 L 75,50 L 83,50" fill="none" />
        <circle cx="75" cy="65" r="2.5" />
        <circle cx="83" cy="50" r="2.5" />
      </g>
    </g>

    {/* Text */}
    <text x="215" y="65" fontSize="30" textAnchor="middle">
      <tspan fill="#166534">MAGGRO</tspan>
      <tspan fill="#86efac">TECH</tspan>
    </text>
  </svg>
);