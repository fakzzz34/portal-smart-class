'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import UserLayout from '@/components/layout/UserLayout';
import TotalKehadiran from '@/components/dashboard/TotalKehadiran';
import JumlahAsetAktif from '@/components/dashboard/JumlahAsetAktif';
import ClassroomImage from '@/components/dashboard/ClassroomImage';
import JadwalSmartClassroom from '@/components/dashboard/JadwalSmartClassroom';

export default function Home() {
  const { user } = useAuth();

  return (
    <UserLayout title="Beranda">
      <div className="p-6">
        <div className="grid grid-cols-5 gap-6 h-[calc(100vh-140px)]">
          {/* Panel 1: Total Kehadiran dan Jumlah Aset Aktif (1/5 width) */}
          <div className="col-span-1">
            <div className="grid grid-rows-2 gap-6 h-full">
              <div className="row-span-1">
                <TotalKehadiran />
              </div>
              <div className="row-span-1">
                <JumlahAsetAktif />
              </div>
            </div>
          </div>
          
          {/* Panel 2: Classroom Image (2/5 width) */}
          <div className="col-span-2">
            <ClassroomImage />
          </div>
          
          {/* Panel 3: Jadwal Smart Classroom (2/5 width) */}
          <div className="col-span-2">
            <JadwalSmartClassroom />
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
