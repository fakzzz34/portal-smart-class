'use client';

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

export default function AkademikPage() {
  // Data untuk bidang studi
  const bidangStudiData = [
    { id: 1, title: 'Matematika', totalMateri: 45, totalQuiz: 15, progress: 75, image: '/bidang-studi-1.svg' },
    { id: 2, title: 'Bahasa Indonesia', totalMateri: 30, totalQuiz: 10, progress: 60, image: '/bidang-studi-2.svg' },
    { id: 3, title: 'Bahasa Inggris', totalMateri: 35, totalQuiz: 12, progress: 40, image: '/bidang-studi-3.svg' },
    { id: 4, title: 'IPA', totalMateri: 50, totalQuiz: 20, progress: 30, image: '/bidang-studi-4.svg' },
    { id: 5, title: 'IPS', totalMateri: 40, totalQuiz: 15, progress: 20, image: '/bidang-studi-5.svg' },
    { id: 6, title: 'Pendidikan Kewarganegaraan', totalMateri: 25, totalQuiz: 8, progress: 10, image: '/bidang-studi-6.svg' },
  ];

  // Data untuk materi terbaru
  const materiTerbaruData = [
    { id: 1, title: 'Persamaan Kuadrat', bidangStudi: 'Matematika', tanggal: '10 Nov 2023', status: 'Baru' },
    { id: 2, title: 'Teks Eksplanasi', bidangStudi: 'Bahasa Indonesia', tanggal: '8 Nov 2023', status: 'Baru' },
    { id: 3, title: 'Present Perfect Tense', bidangStudi: 'Bahasa Inggris', tanggal: '5 Nov 2023', status: 'Selesai' },
    { id: 4, title: 'Sistem Tata Surya', bidangStudi: 'IPA', tanggal: '1 Nov 2023', status: 'Selesai' },
  ];

  return (
    <MainLayout title="Akademik">
      {/* Akses Menu Akademik */}
      <div className="bg-white rounded-lg p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-[#1B1C1E]">Akses Menu Akademik</h2>
          <p className="text-gray-500 text-sm">Klik untuk mengakses menu management</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Link href="/akademik/course-management">
            <div className="relative overflow-hidden rounded-xl border-2 border-blue-500 h-64 w-full group transition-all duration-300 hover:shadow-lg">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 group-hover:opacity-10 transition-opacity duration-300">
                <div className="absolute inset-0 bg-[url('/course1.jpg.svg')] bg-cover bg-center opacity-30"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full w-full p-6 flex flex-col justify-center items-start">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Course</h3>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Management</h3>
              </div>
            </div>
          </Link>
          
          <Link href="/akademik/content-management">
            <div className="relative overflow-hidden rounded-xl border-2 border-blue-500 h-64 w-full group transition-all duration-300 hover:shadow-lg">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 group-hover:opacity-10 transition-opacity duration-300">
                <div className="absolute inset-0 bg-[url('/course2.jpg.svg')] bg-cover bg-center opacity-30"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full w-full p-6 flex flex-col justify-center items-start">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Content</h3>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Management</h3>
              </div>
            </div>
          </Link>
          
          <Link href="/akademik/academic-calendar">
            <div className="relative overflow-hidden rounded-xl border-2 border-blue-500 h-64 w-full group transition-all duration-300 hover:shadow-lg">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 group-hover:opacity-10 transition-opacity duration-300">
                <div className="absolute inset-0 bg-[url('/course3.jpg.svg')] bg-cover bg-center opacity-30"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full w-full p-6 flex flex-col justify-center items-start">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Academic</h3>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Calendar</h3>
              </div>
            </div>
          </Link>
          
          <Link href="/akademik/course-schedule">
            <div className="relative overflow-hidden rounded-xl border-2 border-blue-500 h-64 w-full group transition-all duration-300 hover:shadow-lg">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-blue-100 group-hover:opacity-10 transition-opacity duration-300">
                <div className="absolute inset-0 bg-[url('/course4.jpg.svg')] bg-cover bg-center opacity-30"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full w-full p-6 flex flex-col justify-center items-start">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <svg className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Course</h3>
                <h3 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">Schedule</h3>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}