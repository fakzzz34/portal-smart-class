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

// Define interface for materi data
interface MateriData {
  id: number;
  title: string;
  bidangStudi: string;
  bidangStudiId: number;
  type: string;
  duration: string;
  status: string;
  progress: number;
  description: string;
  guru: string;
  lastAccessed: string;
  image: string;
  score?: number; // Optional score property for quiz type
}

export default function MateriDetailPage() {
  const params = useParams();
  const id = Number(params.id);

  // Data materi berdasarkan ID
  const materiData: Record<number, MateriData> = {
    1: { 
      id: 1, 
      title: 'Persamaan Kuadrat', 
      bidangStudi: 'Matematika',
      bidangStudiId: 1,
      type: 'Materi',
      duration: '2 jam', 
      status: 'Selesai', 
      progress: 100,
      description: 'Persamaan kuadrat adalah persamaan polinomial berderajat dua. Bentuk umum persamaan kuadrat adalah ax² + bx + c = 0, di mana a ≠ 0.',
      guru: 'Budi Santoso, S.Pd.',
      lastAccessed: '10 Nov 2023',
      image: '/bidang-studi-1.svg'
    },
    2: { 
      id: 2, 
      title: 'Fungsi Kuadrat', 
      bidangStudi: 'Matematika',
      bidangStudiId: 1,
      type: 'Materi',
      duration: '1.5 jam', 
      status: 'Selesai', 
      progress: 100,
      description: 'Fungsi kuadrat adalah fungsi polinomial berderajat dua. Bentuk umum fungsi kuadrat adalah f(x) = ax² + bx + c, di mana a ≠ 0.',
      guru: 'Budi Santoso, S.Pd.',
      lastAccessed: '8 Nov 2023',
      image: '/bidang-studi-1.svg'
    },
    3: { 
      id: 3, 
      title: 'Pertidaksamaan Kuadrat', 
      bidangStudi: 'Matematika',
      bidangStudiId: 1,
      type: 'Materi',
      duration: '2 jam', 
      status: 'Belum Selesai', 
      progress: 60,
      description: 'Pertidaksamaan kuadrat adalah pertidaksamaan yang mengandung variabel berderajat dua. Bentuk umum pertidaksamaan kuadrat adalah ax² + bx + c > 0 atau ax² + bx + c < 0, di mana a ≠ 0.',
      guru: 'Budi Santoso, S.Pd.',
      lastAccessed: '5 Nov 2023',
      image: '/bidang-studi-1.svg'
    },
    4: { 
      id: 4, 
      title: 'Quiz Persamaan dan Fungsi Kuadrat', 
      bidangStudi: 'Matematika',
      bidangStudiId: 1,
      type: 'Quiz',
      duration: '45 menit', 
      status: 'Selesai', 
      progress: 100,
      description: 'Quiz untuk menguji pemahaman tentang persamaan dan fungsi kuadrat.',
      guru: 'Budi Santoso, S.Pd.',
      lastAccessed: '3 Nov 2023',
      image: '/bidang-studi-1.svg',
      score: 85
    },
    5: { 
      id: 5, 
      title: 'Sistem Persamaan Linear', 
      bidangStudi: 'Matematika',
      bidangStudiId: 1,
      type: 'Materi',
      duration: '2.5 jam', 
      status: 'Belum Selesai', 
      progress: 30,
      description: 'Sistem persamaan linear adalah kumpulan dari dua atau lebih persamaan linear dengan variabel yang sama.',
      guru: 'Budi Santoso, S.Pd.',
      lastAccessed: '1 Nov 2023',
      image: '/bidang-studi-1.svg'
    },
  };

  // Data sub-materi
  const subMateriData = [
    { id: 1, title: 'Pengertian Persamaan Kuadrat', duration: '15 menit', type: 'Video', status: 'Selesai' },
    { id: 2, title: 'Bentuk Umum Persamaan Kuadrat', duration: '20 menit', type: 'Dokumen', status: 'Selesai' },
    { id: 3, title: 'Menentukan Akar Persamaan Kuadrat', duration: '25 menit', type: 'Video', status: 'Selesai' },
    { id: 4, title: 'Rumus Kuadratik', duration: '30 menit', type: 'Interaktif', status: 'Selesai' },
    { id: 5, title: 'Diskriminan', duration: '20 menit', type: 'Dokumen', status: 'Selesai' },
    { id: 6, title: 'Latihan Soal', duration: '30 menit', type: 'Latihan', status: 'Selesai' },
  ];

  const materi = materiData[id as keyof typeof materiData] || materiData[1];

  return (
    <MainLayout title={materi.title}>
      {/* Header Materi */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <Link href={`/akademik/bidang-studi/${materi.bidangStudiId}`} className="text-indigo-600 hover:text-indigo-800 mr-2">
              {materi.bidangStudi}
            </Link>
            <span className="text-gray-500">/</span>
            <span className="ml-2 text-gray-500">{materi.title}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Simpan
            </Button>
            <Button variant="outline" size="sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Bagikan
            </Button>
          </div>
        </div>
        
        <Card className="p-6">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/3 pr-0 md:pr-6 mb-6 md:mb-0">
              <h1 className="text-2xl font-bold mb-2">{materi.title}</h1>
              <div className="flex flex-wrap gap-3 mb-4">
                <Badge 
                  variant={materi.type === 'Materi' ? 'primary' : 'warning'}
                  size="sm"
                >
                  {materi.type}
                </Badge>
                <Badge 
                  variant={materi.status === 'Selesai' ? 'success' : 'default'}
                  size="sm"
                >
                  {materi.status}
                </Badge>
                <span className="text-sm text-gray-500">{materi.duration}</span>
              </div>
              <p className="text-gray-600 mb-4">{materi.description}</p>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 rounded-full overflow-hidden mr-2">
                  <Image 
                    src="/avatar.png.svg" 
                    alt={materi.guru} 
                    width={32} 
                    height={32} 
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">{materi.guru}</p>
                  <p className="text-xs text-gray-500">Terakhir diakses: {materi.lastAccessed}</p>
                </div>
              </div>
              {materi.type === 'Quiz' && materi.status === 'Selesai' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium text-green-800">Nilai Quiz</h3>
                    <span className="text-2xl font-bold text-green-600">{materi.score}/100</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">Quiz telah diselesaikan pada {materi.lastAccessed}</p>
                </div>
              )}
              <div className="mt-6">
                {materi.status === 'Selesai' ? (
                  <Button variant="primary">
                    Pelajari Kembali
                  </Button>
                ) : (
                  <Button variant="primary">
                    Lanjutkan Belajar
                  </Button>
                )}
              </div>
            </div>
            <div className="md:w-1/3">
              <div className="bg-gray-100 rounded-lg p-4">
                <h3 className="font-medium mb-3">Progress</h3>
                <ProgressBar progress={materi.progress} />
                <p className="text-right text-sm text-gray-500 mt-1">{materi.progress}% Selesai</p>
                
                <h3 className="font-medium mt-6 mb-3">Informasi</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Bidang Studi</span>
                    <span className="text-sm font-medium">{materi.bidangStudi}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Durasi</span>
                    <span className="text-sm font-medium">{materi.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Tipe</span>
                    <span className="text-sm font-medium">{materi.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Pengajar</span>
                    <span className="text-sm font-medium">{materi.guru}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Konten Materi */}
      {materi.type === 'Materi' && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Konten Pembelajaran</h2>
          <Card>
            <div className="divide-y divide-gray-200">
              {subMateriData.map((subMateri) => (
                <div key={subMateri.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center">
                    <div className="mr-4">
                      {subMateri.type === 'Video' && (
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      )}
                      {subMateri.type === 'Dokumen' && (
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                      )}
                      {subMateri.type === 'Interaktif' && (
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                      )}
                      {subMateri.type === 'Latihan' && (
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{subMateri.title}</h3>
                      <div className="flex text-sm text-gray-500">
                        <span className="mr-3">{subMateri.duration}</span>
                        <span>{subMateri.type}</span>
                      </div>
                    </div>
                    <div>
                      {subMateri.status === 'Selesai' ? (
                        <Button variant="outline" size="sm">
                          Lihat Kembali
                        </Button>
                      ) : (
                        <Button variant="primary" size="sm">
                          Mulai
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Quiz */}
      {materi.type === 'Quiz' && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Hasil Quiz</h2>
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm text-gray-500 mb-1">Nilai</h3>
                <p className="text-3xl font-bold text-indigo-600">{materi.score}/100</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm text-gray-500 mb-1">Waktu Pengerjaan</h3>
                <p className="text-3xl font-bold text-indigo-600">35 menit</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm text-gray-500 mb-1">Jawaban Benar</h3>
                <p className="text-3xl font-bold text-indigo-600">17/20</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="font-medium mb-4">Analisis Jawaban</h3>
              <div className="bg-gray-100 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm">Jawaban Benar (17)</span>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span className="text-sm">Jawaban Salah (3)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                  <span className="text-sm">Tidak Dijawab (0)</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between">
              <Button variant="outline">
                Lihat Detail Jawaban
              </Button>
              <Button variant="primary">
                Coba Lagi
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Materi Terkait */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Materi Terkait</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-4">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                <Image 
                  src="/bidang-studi-1.svg" 
                  alt="Matematika" 
                  width={30} 
                  height={30} 
                />
              </div>
              <div>
                <h3 className="font-medium mb-1">Fungsi Kuadrat</h3>
                <div className="flex text-xs text-gray-500 mb-2">
                  <span className="mr-2">Matematika</span>
                  <span>1.5 jam</span>
                </div>
                <Badge variant="success" size="sm">Selesai</Badge>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                <Image 
                  src="/bidang-studi-1.svg" 
                  alt="Matematika" 
                  width={30} 
                  height={30} 
                />
              </div>
              <div>
                <h3 className="font-medium mb-1">Pertidaksamaan Kuadrat</h3>
                <div className="flex text-xs text-gray-500 mb-2">
                  <span className="mr-2">Matematika</span>
                  <span>2 jam</span>
                </div>
                <Badge variant="default" size="sm">Belum Selesai</Badge>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mr-4">
                <Image 
                  src="/bidang-studi-1.svg" 
                  alt="Matematika" 
                  width={30} 
                  height={30} 
                />
              </div>
              <div>
                <h3 className="font-medium mb-1">Sistem Persamaan Linear</h3>
                <div className="flex text-xs text-gray-500 mb-2">
                  <span className="mr-2">Matematika</span>
                  <span>2.5 jam</span>
                </div>
                <Badge variant="default" size="sm">Belum Selesai</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}