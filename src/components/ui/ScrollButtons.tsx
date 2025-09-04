'use client';

import React, { useCallback } from 'react';

interface ScrollButtonsProps {
  scrollContainerId: string;
  scrollAmount?: number;
}

const ScrollButtons: React.FC<ScrollButtonsProps> = ({ 
  scrollContainerId,
  scrollAmount = 300
}) => {
  // Gunakan useCallback untuk memastikan fungsi tidak dibuat ulang pada setiap render
  const handleScrollLeft = useCallback(() => {
    const container = document.getElementById(scrollContainerId);
    if (container) {
      container.scrollBy({ 
        left: -scrollAmount, 
        behavior: 'smooth' 
      });
    }
  }, [scrollContainerId, scrollAmount]);

  const handleScrollRight = useCallback(() => {
    const container = document.getElementById(scrollContainerId);
    if (container) {
      container.scrollBy({ 
        left: scrollAmount, 
        behavior: 'smooth' 
      });
    }
  }, [scrollContainerId, scrollAmount]);

  return (
    <>
      <button 
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-md p-2 z-10 hover:bg-gray-100 transition-all duration-200 hover:scale-110"
        onClick={handleScrollLeft}
        style={{ opacity: 0.9 }}
        aria-label="Scroll ke item sebelumnya"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button 
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-md p-2 z-10 hover:bg-gray-100 transition-all duration-200 hover:scale-110"
        onClick={handleScrollRight}
        style={{ opacity: 0.9 }}
        aria-label="Scroll ke item berikutnya"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </>
  );
};

export default ScrollButtons;