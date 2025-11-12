
import React from 'react';

export const BugIcon: React.FC<{ className?: string }> = ({ className }) => (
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
      d="M12 2a4 4 0 00-4 4v2a2 2 0 00-2 2v2a6 6 0 006 6h0a6 6 0 006-6v-2a2 2 0 00-2-2V6a4 4 0 00-4-4zM6 14h12M9 18v2m6-2v2"
    />
  </svg>
);
