'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Image from 'next/image';

interface AsetItem {
  id: number;
  name: string;
  count: number;
  icon: string;
}

const JumlahAsetAktif: React.FC = () => {
  const asetItems: AsetItem[] = [
    { id: 1, name: 'Speaker', count: 20, icon: '/speaker.svg' },
    { id: 2, name: 'CCTV Kelas 1', count: 20, icon: '/cctv1.svg' },
    { id: 3, name: 'CCTV Kelas 2', count: 20, icon: '/cctv2.svg' },
    { id: 4, name: 'Interactive Display', count: 20, icon: '/display.svg' },
  ];

  return (
    <Card className="h-full">
      <div className="flex flex-col h-full">
        <h2 className="text-lg font-bold mb-4">Jumlah Aset Aktif</h2>
        
        <div className="bg-gray-100 rounded-lg mb-4">
          <div className="grid grid-cols-3 p-2 text-sm font-medium">
            <div className="px-2">Foto</div>
            <div className="px-2">Nama</div>
            <div className="px-2 text-right">Jumlah</div>
          </div>
        </div>
        
        <div className="flex-grow overflow-auto">
          {asetItems.map((item) => (
            <div key={item.id} className="grid grid-cols-3 items-center py-3 border-b border-gray-100">
              <div className="px-2">
                <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                  {/* Placeholder for actual images */}
                  <div className="text-gray-500 text-xs">Icon</div>
                </div>
              </div>
              <div className="px-2 font-medium">{item.name}</div>
              <div className="px-2 text-right text-xl font-bold">{item.count}</div>
            </div>
          ))}
        </div>
        
        <div className="mt-4">
          <button className="text-blue-600 text-sm font-medium">Lihat semua aset</button>
        </div>
      </div>
    </Card>
  );
};

export default JumlahAsetAktif;