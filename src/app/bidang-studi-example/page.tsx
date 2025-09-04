'use client';

import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import BidangStudiCard from '@/components/ui/BidangStudiCard';
import Container from '@/components/ui/Container';

export default function BidangStudiExamplePage() {
  // Data untuk bidang studi
  const bidangStudiData = [
    { id: 1, title: 'Matematika', subBidang: 5, materi: 30, quiz: 15, image: '/bidang-studi-1.svg' },
    { id: 2, title: 'Bahasa Indonesia', subBidang: 4, materi: 25, quiz: 10, image: '/bidang-studi-2.svg' },
    { id: 3, title: 'Bahasa Inggris', subBidang: 4, materi: 28, quiz: 12, image: '/bidang-studi-3.svg' },
    { id: 4, title: 'IPA', subBidang: 6, materi: 35, quiz: 18, image: '/bidang-studi-4.svg' },
    { id: 5, title: 'IPS', subBidang: 5, materi: 32, quiz: 14, image: '/bidang-studi-5.svg' },
    { id: 6, title: 'Pendidikan Kewarganegaraan', subBidang: 3, materi: 20, quiz: 8, image: '/bidang-studi-6.svg' },
  ];

  return (
    <MainLayout title="Contoh Bidang Studi">
      <Container className="p-6 mb-6">
        <h2 className="text-lg font-medium mb-4 text-[#5D5E62]">Contoh Komponen Bidang Studi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bidangStudiData.map((bidangStudi) => (
            <BidangStudiCard
              key={bidangStudi.id}
              id={bidangStudi.id}
              title={bidangStudi.title}
              image={bidangStudi.image}
              subBidang={bidangStudi.subBidang}
              materi={bidangStudi.materi}
              quiz={bidangStudi.quiz}
            />
          ))}
        </div>
      </Container>
    </MainLayout>
  );
}