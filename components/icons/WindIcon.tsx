
import React from 'react';

export const WindIcon: React.FC<{ className?: string }> = ({ className }) => (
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
      d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm-7 4c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7-7-3.13-7-7zm9.64-4.36c-.53-.53-1.23-.84-2-.84s-1.47.31-2 .84l-2.01 2.01c-.53.53-.84 1.23-.84 2s.31 1.47.84 2l2.01 2.01c.53.53 1.23.84 2 .84s1.47-.31 2-.84l2.01-2.01c.53-.53.84-1.23.84-2s-.31-1.47-.84-2l-2.01-2.01z"
    />
  </svg>
);
