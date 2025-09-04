'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import Image from 'next/image';
import Link from 'next/link';

export default function BidangStudiDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  // Data bidang studi berdasarkan ID
  const bidangStudiData = {
    1: { 
      id: 1, 
      title: 'Matematika', 
      description: 'Matematika adalah ilmu yang mempelajari tentang bilangan, struktur, ruang, dan perubahan.',
      totalMateri: 45, 
      totalQuiz: 15, 
      progress: 75, 
      image: '/bidang-studi-1.svg',
      guru: 'Budi Santoso, S.Pd.',
      kelas: 'VII, VIII, IX'
    },
    2: { 
      id: 2, 
      title: 'Bahasa Indonesia', 
      description: 'Bahasa Indonesia adalah pelajaran yang mempelajari tentang tata bahasa, sastra, dan komunikasi dalam Bahasa Indonesia.',
      totalMateri: 30, 
      totalQuiz: 10, 
      progress: 60, 
      image: '/bidang-studi-2.svg',
      guru: 'Siti Aminah, M.Pd.',
      kelas: 'VII, VIII, IX'
    },
    3: { 
      id: 3, 
      title: 'Bahasa Inggris', 
      description: 'Bahasa Inggris adalah pelajaran yang mempelajari tentang tata bahasa, kosakata, dan komunikasi dalam Bahasa Inggris.',
      totalMateri: 35, 
      totalQuiz: 12, 
      progress: 40, 
      image: '/bidang-studi-3.svg',
      guru: 'John Smith, M.Ed.',
      kelas: 'VII, VIII, IX'
    },
    4: { 
      id: 4, 
      title: 'IPA', 
      description: 'Ilmu Pengetahuan Alam adalah pelajaran yang mempelajari tentang fenomena alam, fisika, kimia, dan biologi.',
      totalMateri: 50, 
      totalQuiz: 20, 
      progress: 30, 
      image: '/bidang-studi-4.svg',
      guru: 'Agus Wijaya, S.Si.',
      kelas: 'VII, VIII, IX'
    },
    5: { 
      id: 5, 
      title: 'IPS', 
      description: 'Ilmu Pengetahuan Sosial adalah pelajaran yang mempelajari tentang sejarah, geografi, ekonomi, dan sosiologi.',
      totalMateri: 40, 
      totalQuiz: 15, 
      progress: 20, 
      image: '/bidang-studi-5.svg',
      guru: 'Dewi Lestari, S.Pd.',
      kelas: 'VII, VIII, IX'
    },
    6: { 
      id: 6, 
      title: 'Pendidikan Kewarganegaraan', 
      description: 'Pendidikan Kewarganegaraan adalah pelajaran yang mempelajari tentang hak dan kewajiban warga negara, demokrasi, dan nilai-nilai Pancasila.',
      totalMateri: 25, 
      totalQuiz: 8, 
      progress: 10, 
      image: '/bidang-studi-6.svg',
      guru: 'Hadi Supriyanto, S.H.',
      kelas: 'VII, VIII, IX'
    },
  };

  // Data materi untuk bidang studi ini
  const materiData = [
    { id: 1, title: 'Persamaan Kuadrat', type: 'Materi', duration: '2 jam', status: 'Selesai' },
    { id: 2, title: 'Fungsi Kuadrat', type: 'Materi', duration: '1.5 jam', status: 'Selesai' },
    { id: 3, title: 'Pertidaksamaan Kuadrat', type: 'Materi', duration: '2 jam', status: 'Belum Selesai' },
    { id: 4, title: 'Quiz Persamaan dan Fungsi Kuadrat', type: 'Quiz', duration: '45 menit', status: 'Selesai' },
    { id: 5, title: 'Sistem Persamaan Linear', type: 'Materi', duration: '2.5 jam', status: 'Belum Selesai' },
  ];

  // Data guru untuk bidang studi ini
  const guruData = [
    { id: 1, name: 'Budi Santoso, S.Pd.', role: 'Guru Utama', image: '/avatar.png.svg' },
    { id: 2, name: 'Rina Wulandari, S.Pd.', role: 'Guru Pendamping', image: '/avatar.png.svg' },
  ];

  const bidangStudi = bidangStudiData[id as keyof typeof bidangStudiData] || bidangStudiData[1];

  return (
    <MainLayout title={bidangStudi.title}>
      {/* Header Bidang Studi */}
      <div className="mb-8">
        <Card className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center">
            <div className="w-20 h-20 bg-indigo-100 rounded-lg flex items-center justify-center mr-6 mb-4 md:mb-0">
              <Image 
                src={bidangStudi.image} 
                alt={bidangStudi.title} 
                width={50} 
                height={50} 
              />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">{bidangStudi.title}</h1>
              <p className="text-gray-600 mb-4">{bidangStudi.description}</p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <span className="text-sm text-gray-500">Materi</span>
                  <p className="text-lg font-semibold">{bidangStudi.totalMateri}</p>
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <span className="text-sm text-gray-500">Quiz</span>
                  <p className="text-lg font-semibold">{bidangStudi.totalQuiz}</p>
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <span className="text-sm text-gray-500">Guru</span>
                  <p className="text-lg font-semibold">{bidangStudi.guru}</p>
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <span className="text-sm text-gray-500">Kelas</span>
                  <p className="text-lg font-semibold">{bidangStudi.kelas}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm text-gray-500 mb-2">Progress Pembelajaran</p>
            <ProgressBar progress={bidangStudi.progress} />
            <div className="text-right text-sm text-gray-500 mt-1">
              {bidangStudi.progress}% Selesai
            </div>
          </div>
        </Card>
      </div>

      {/* Materi dan Quiz */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Materi dan Quiz</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Filter
            </Button>
            <Button variant="primary" size="sm">
              Tambah Materi
            </Button>
          </div>
        </div>
        
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durasi</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {materiData.map((materi) => (
                  <tr key={materi.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{materi.title}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge 
                        variant={materi.type === 'Materi' ? 'primary' : 'warning'}
                        size="sm"
                      >
                        {materi.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{materi.duration}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge 
                        variant={materi.status === 'Selesai' ? 'success' : 'default'}
                        size="sm"
                      >
                        {materi.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link href={`/akademik/materi/${materi.id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                        Lihat
                      </Link>
                      <button className="text-gray-500 hover:text-gray-700">
                        •••
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Guru Pengajar */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Guru Pengajar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guruData.map((guru) => (
            <Card key={guru.id} className="p-6">
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image 
                    src={guru.image} 
                    alt={guru.name} 
                    width={64} 
                    height={64} 
                  />
                </div>
                <div>
                  <h3 className="font-medium">{guru.name}</h3>
                  <p className="text-sm text-gray-500">{guru.role}</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Hubungi
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Diskusi */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Diskusi Terbaru</h2>
          <Button variant="outline" size="sm">
            Lihat Semua
          </Button>
        </div>
        
        <Card className="p-6">
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-start mb-2">
                <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                  <Image 
                    src="/avatar.png.svg" 
                    alt="User" 
                    width={40} 
                    height={40} 
                  />
                </div>
                <div>
                  <h4 className="font-medium">Ahmad Rizki</h4>
                  <p className="text-xs text-gray-500">2 jam yang lalu</p>
                </div>
              </div>
              <p className="text-gray-700">Bagaimana cara menyelesaikan soal pertidaksamaan kuadrat nomor 5 pada halaman 42?</p>
              <div className="mt-3 flex gap-4">
                <button className="text-sm text-gray-500 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                  12
                </button>
                <button className="text-sm text-gray-500 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                  8 Balasan
                </button>
              </div>
            </div>
            
            <div>
              <div className="flex items-start mb-2">
                <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                  <Image 
                    src="/avatar.png.svg" 
                    alt="User" 
                    width={40} 
                    height={40} 
                  />
                </div>
                <div>
                  <h4 className="font-medium">Siti Nurhaliza</h4>
                  <p className="text-xs text-gray-500">5 jam yang lalu</p>
                </div>
              </div>
              <p className="text-gray-700">Apakah ada yang bisa menjelaskan konsep diskriminan pada persamaan kuadrat?</p>
              <div className="mt-3 flex gap-4">
                <button className="text-sm text-gray-500 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                  8
                </button>
                <button className="text-sm text-gray-500 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                  5 Balasan
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex">
              <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                <Image 
                  src="/avatar.png.svg" 
                  alt="User" 
                  width={40} 
                  height={40} 
                />
              </div>
              <div className="flex-1">
                <textarea 
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  placeholder="Tulis komentar atau pertanyaan..."
                  rows={3}
                ></textarea>
                <div className="mt-2 flex justify-end">
                  <Button variant="primary" size="sm">
                    Kirim
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}