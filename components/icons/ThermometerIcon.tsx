
import React from 'react';

export const ThermometerIcon: React.FC<{ className?: string }> = ({ className }) => (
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
      d="M13 16V6a1 1 0 00-1-1H9a1 1 0 00-1 1v10a4 4 0 105 0zM9 16a2 2 0 100 4 2 2 0 000-4z"
    />
  </svg>
);
