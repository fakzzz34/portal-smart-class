'use client';

import React, { useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Course {
  id: number | string;
  title: string;
  image: string;
  subBidang: number;
  materi: number;
  quiz: number;
}

interface CourseScrollContainerProps {
  courses: Course[];
}

const CourseScrollContainer: React.FC<CourseScrollContainerProps> = ({ courses }) => {
  // Definisikan fungsi scroll langsung di komponen ini
  const handleScrollLeft = useCallback(() => {
    const container = document.getElementById('course-scroll-container');
    if (container) {
      container.scrollBy({ 
        left: -300, 
        behavior: 'smooth' 
      });
    }
  }, []);

  const handleScrollRight = useCallback(() => {
    const container = document.getElementById('course-scroll-container');
    if (container) {
      container.scrollBy({ 
        left: 300, 
        behavior: 'smooth' 
      });
    }
  }, []);

  return (
    <div className="relative">
      {/* Tombol scroll kiri */}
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
      
      <div className="overflow-x-auto pb-4 hide-scrollbar" id="course-scroll-container">
        <div
          className="flex space-x-4"
          style={{ minWidth: "max-content" }}
        >
          {courses.map((course) => (
            <Link
              href={`/course/${course.id}`}
              key={course.id}
              className="min-w-[300px] max-w-[300px]"
            >
              <div className="bg-[#F5F7F9] border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition-all duration-300">
                <div className="relative h-40 w-full overflow-hidden p-3">
                  <div className="relative h-full w-full rounded-lg overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-[#5D5E62] text-base font-bold mb-2">
                    {course.title}
                  </h3>
                  <div className="flex flex-row items-center space-x-4">
                    <span className="text-[#5D5E62] text-[14px] flex items-center">
                      <div className="w-4 h-4 text-[#5C6378] mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M4 6.75A.75.75 0 014.75 6h14.5a.75.75 0 010 1.5H4.75A.75.75 0 014 6.75zm0 5.5a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H4.75a.75.75 0 01-.75-.75zm0 5.5a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H4.75a.75.75 0 01-.75-.75z" />
                        </svg>
                      </div>
                      {course.subBidang} Sub Bidang
                    </span>
                    <span className="text-[#5D5E62] text-[14px] flex items-center">
                      <div className="w-4 h-4 text-[#5C6378] mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z" />
                        </svg>
                      </div>
                      {course.materi} Materi
                    </span>
                    <span className="text-[#5D5E62] text-[14px] flex items-center">
                      <div className="w-4 h-4 text-[#5C6378] mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16.5 6a3 3 0 00-3-3H6a3 3 0 00-3 3v7.5a3 3 0 003 3v-6A4.5 4.5 0 0110.5 6h6z" />
                          <path d="M18 7.5a3 3 0 013 3V18a3 3 0 01-3 3h-7.5a3 3 0 01-3-3v-7.5a3 3 0 013-3H18z" />
                        </svg>
                      </div>
                      {course.quiz} Quiz
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      
      {/* Tombol scroll kanan */}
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
    </div>
  );
};

export default CourseScrollContainer;