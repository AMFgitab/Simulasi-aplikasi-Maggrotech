
import React from 'react';

export const DropletIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7.5 16.5C7.5 19.57 9.93 22 13 22s5.5-2.43 5.5-5.5c0-2.07-1.14-3.87-2.8-4.83.1-.33.15-.67.15-1.02 0-3.3-2.69-6-6-6s-6 2.7-6 6c0 .35.05.69.15 1.02C8.64 12.63 7.5 14.43 7.5 16.5z"
    />
  </svg>
);
