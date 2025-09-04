'use client';

import React from 'react';
import Card from '@/components/ui/Card';

interface AgendaItemProps {
  jenisKegiatan: string;
  namaKegiatan: string;
  waktu: string;
  penanggungJawab: string;
  borderColor: string;
}

const AgendaItem: React.FC<AgendaItemProps> = ({
  jenisKegiatan,
  namaKegiatan,
  waktu,
  penanggungJawab,
  borderColor
}) => {
  return (
    <div className="mb-4 bg-gray-50 rounded-lg p-4 relative">
      <div 
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-lg" 
        style={{ backgroundColor: borderColor }}
      />
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="text-sm font-medium">Jenis Kegiatan:</p>
          <h3 className="text-lg font-bold">{jenisKegiatan}</h3>
        </div>
        <div className="flex space-x-2">
          <button className="text-blue-500 p-2 rounded-full hover:bg-blue-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button className="text-red-500 p-2 rounded-full hover:bg-red-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>
      <div className="mb-2">
        <p className="text-sm font-medium">Nama Kegiatan:</p>
        <p className="text-base">{namaKegiatan}</p>
      </div>
      <div className="mb-2">
        <p className="text-sm font-medium">Waktu:</p>
        <p className="text-base">{waktu}</p>
      </div>
      <div>
        <p className="text-sm font-medium">Penanggungjawab:</p>
        <p className="text-base">{penanggungJawab}</p>
      </div>
    </div>
  );
};

const AgendaKegiatan: React.FC<{ tanggal: string }> = ({ tanggal }) => {
  // Data dummy untuk agenda kegiatan
  const agendaItems = [
    {
      jenisKegiatan: 'Libur Semester',
      namaKegiatan: 'Libur Ujian Semester Genap 2024',
      waktu: '-',
      penanggungJawab: 'Dr. Syarifudin M.Si',
      borderColor: '#F97316' // Orange
    },
    {
      jenisKegiatan: 'Jadwal Pelatihan',
      namaKegiatan: 'Piknik Bersama Dosen',
      waktu: '14.00 - 17.00 WIB',
      penanggungJawab: 'Dr. Syarifudin M.Si',
      borderColor: '#22C55E' // Green
    }
  ];

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-4">Agenda Kegiatan</h2>
      <h3 className="text-xl font-medium mb-4">{tanggal}</h3>
      
      {agendaItems.map((item, index) => (
        <AgendaItem
          key={index}
          jenisKegiatan={item.jenisKegiatan}
          namaKegiatan={item.namaKegiatan}
          waktu={item.waktu}
          penanggungJawab={item.penanggungJawab}
          borderColor={item.borderColor}
        />
      ))}
    </Card>
  );
};

export default AgendaKegiatan;