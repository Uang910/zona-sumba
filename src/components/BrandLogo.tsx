import React from 'react';

export function BrandLogo({ className = 'w-11 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 21.5C12.5 11.5 23 11 32 19.5C40.5 27.5 51 27 60 18.5C52.5 29 40.5 31.5 30.5 23C22 15.8 12.5 16.5 4 21.5Z"
        fill="#1B6E72"
      />
      <path
        d="M11 14C18.5 7 28 6.5 36.5 13.5C43.5 19.2 51.5 19.5 58 14.5C51.5 21.5 42.5 22.5 34.5 16.5C27 10.8 18.5 10.5 11 14Z"
        fill="#3CA3A6"
      />
    </svg>
  );
}
