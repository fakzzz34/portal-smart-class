'use client';

import React, { useState } from 'react';
import UserLayout from '@/components/layout/UserLayout';
import Kalender from '@/components/agenda/Kalender';
import AgendaKegiatan from '@/components/agenda/AgendaKegiatan';

export default function AgendaPage() {
  const [selectedDate, setSelectedDate] = useState(12); // Default tanggal 12
  const [tanggalDisplay, setTanggalDisplay] = useState('Senin, 12 Januari 2025');

  const handleDateSelect = (date: number) => {
    setSelectedDate(date);
    setTanggalDisplay(`Senin, ${date} Januari 2025`); // Untuk demo, kita anggap semua hari adalah Senin
  };

  return (
    <UserLayout title="Agenda">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Agenda Kegiatan - lebar 360px di sebelah kiri */}
          <div className="w-full lg:w-[360px]">
            <AgendaKegiatan tanggal={tanggalDisplay} />
          </div>
          
          {/* Kalender - mengisi sisa ruang */}
          <div className="flex-1">
            <Kalender onDateSelect={handleDateSelect} />
          </div>
        </div>
      </div>
    </UserLayout>
  );
}