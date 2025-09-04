'use client';

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function DetailPenggunaPage() {
  const params = useParams();
  const userId = params.id;
  
  // Data pengguna (dalam aplikasi nyata, ini akan diambil dari API berdasarkan ID)
  const userData = {
    id: userId,
    name: 'Budi Santoso',
    email: 'budi.santoso@example.com',
    role: 'Guru',
    status: 'Aktif',
    phone: '+62 812-3456-7890',
    address: 'Jl. Pendidikan No. 123, Jakarta Selatan',
    joinDate: '15 Agustus 2020',
    lastActive: '2 jam yang lalu',
    avatar: '/avatar.png.svg',
    bio: 'Guru Matematika dengan pengalaman mengajar selama 8 tahun. Lulusan S2 Pendidikan Matematika dari Universitas Indonesia.',
    subjects: ['Matematika', 'Fisika'],
    classes: ['X-A', 'XI-B', 'XII-A'],
    achievements: [
      'Guru Teladan Tingkat Provinsi 2022',
      'Pembimbing Olimpiade Matematika Nasional 2021',
      'Penulis Buku Matematika SMA Kurikulum Merdeka'
    ],
    activities: [
      { date: '12 Juni 2023', activity: 'Mengunggah materi baru: Kalkulus Dasar', type: 'upload' },
      { date: '10 Juni 2023', activity: 'Membuat kuis: Integral dan Turunan', type: 'quiz' },
      { date: '5 Juni 2023', activity: 'Menghadiri rapat guru bidang studi', type: 'meeting' },
      { date: '1 Juni 2023', activity: 'Menilai tugas siswa kelas XI-B', type: 'assessment' },
      { date: '28 Mei 2023', activity: 'Membuat forum diskusi: Aplikasi Matematika', type: 'forum' }
    ]
  };
  
  // Statistik pengguna (contoh data)
  const userStats = {
    materialsUploaded: 45,
    quizzesCreated: 32,
    averageScore: 85,
    totalStudents: 120,
    activeClasses: 3,
    completionRate: 92
  };

  return (
    <MainLayout title={`Profil Pengguna: ${userData.name}`}>
      <div className="mb-3 sm:mb-4">
        <Link href="/pengguna" className="inline-flex items-center text-sm sm:text-base text-indigo-600 hover:text-indigo-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke Daftar Pengguna
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Profil Pengguna */}
        <Card className="p-4 sm:p-6 lg:col-span-1">
          <div className="flex flex-col items-center text-center mb-4 sm:mb-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-3 sm:mb-4">
              <Image 
                src={userData.avatar} 
                alt={userData.name} 
                width={128} 
                height={128} 
                className="object-cover"
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">{userData.name}</h2>
            <div className="mt-2">
              <Badge 
                variant={userData.role === 'Admin' ? 'primary' : userData.role === 'Guru' ? 'success' : 'default'}
              >
                {userData.role}
              </Badge>
            </div>
            <div className="flex items-center mt-2">
              <div className={`h-2.5 w-2.5 rounded-full mr-2 ${userData.status === 'Aktif' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              <span className="text-sm text-gray-500">{userData.status}</span>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-3 sm:pt-4">
            <h3 className="text-base sm:text-lg font-medium mb-3 sm:mb-4">Informasi Kontak</h3>
            <div className="space-y-3">
              <div className="flex">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-600">{userData.email}</span>
              </div>
              <div className="flex">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-600">{userData.phone}</span>
              </div>
              <div className="flex">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-600">{userData.address}</span>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-3 sm:pt-4 mt-3 sm:mt-4">
            <h3 className="text-base sm:text-lg font-medium mb-3 sm:mb-4">Informasi Akun</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm sm:text-base text-gray-500">Bergabung Sejak</span>
                <span className="text-sm sm:text-base text-gray-700">{userData.joinDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm sm:text-base text-gray-500">Terakhir Aktif</span>
                <span className="text-sm sm:text-base text-gray-700">{userData.lastActive}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm sm:text-base text-gray-500">ID Pengguna</span>
                <span className="text-sm sm:text-base text-gray-700">#{userData.id}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="primary" className="w-full sm:flex-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Edit Profil
            </Button>
            <Button variant="outline" className="w-full sm:flex-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Jadwal
            </Button>
          </div>
        </Card>
        
        {/* Konten Utama */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bio dan Informasi */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">Tentang</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{userData.bio}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {userData.role === 'Guru' && (
                <div>
                  <h4 className="text-base sm:text-lg font-medium mb-2 sm:mb-3">Mata Pelajaran</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.subjects.map((subject, index) => (
                      <Badge key={index} variant="default">{subject}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {userData.role === 'Guru' && (
                <div>
                  <h4 className="text-base sm:text-lg font-medium mb-2 sm:mb-3">Kelas yang Diajar</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.classes.map((cls, index) => (
                      <Badge key={index} variant="default">{cls}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {userData.role === 'Guru' && (
                <div className="md:col-span-2">
                  <h4 className="text-base sm:text-lg font-medium mb-2 sm:mb-3">Prestasi</h4>
                  <ul className="list-disc list-inside text-sm sm:text-base text-gray-600 space-y-1">
                    {userData.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
          
          {/* Statistik */}
          {userData.role === 'Guru' && (
            <Card className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">Statistik Pengajaran</h3>
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 bg-indigo-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-indigo-600">{userStats.materialsUploaded}</div>
                  <div className="text-xs sm:text-sm text-gray-500">Materi Diunggah</div>
                </div>
                <div className="p-3 sm:p-4 bg-green-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-green-600">{userStats.quizzesCreated}</div>
                  <div className="text-xs sm:text-sm text-gray-500">Kuis Dibuat</div>
                </div>
                <div className="p-3 sm:p-4 bg-yellow-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-yellow-600">{userStats.averageScore}</div>
                  <div className="text-xs sm:text-sm text-gray-500">Rata-rata Nilai</div>
                </div>
                <div className="p-3 sm:p-4 bg-blue-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">{userStats.totalStudents}</div>
                  <div className="text-xs sm:text-sm text-gray-500">Total Siswa</div>
                </div>
                <div className="p-3 sm:p-4 bg-purple-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-purple-600">{userStats.activeClasses}</div>
                  <div className="text-xs sm:text-sm text-gray-500">Kelas Aktif</div>
                </div>
                <div className="p-3 sm:p-4 bg-pink-50 rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-pink-600">{userStats.completionRate}%</div>
                  <div className="text-xs sm:text-sm text-gray-500">Tingkat Penyelesaian</div>
                </div>
              </div>
            </Card>
          )}
          
          {/* Aktivitas Terbaru */}
          <Card className="p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">Aktivitas Terbaru</h3>
            <div className="space-y-4">
              {userData.activities.map((activity, index) => (
                <div key={index} className="flex items-start pb-3 sm:pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="mr-3 sm:mr-4">
                    {activity.type === 'upload' && (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                      </div>
                    )}
                    {activity.type === 'quiz' && (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                    )}
                    {activity.type === 'meeting' && (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-purple-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                    )}
                    {activity.type === 'assessment' && (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </div>
                    )}
                    {activity.type === 'forum' && (
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base text-gray-700">{activity.activity}</div>
                    <div className="text-xs sm:text-sm text-gray-500">{activity.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}