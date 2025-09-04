'use client';

import React from 'react';
import UserLayout from '@/components/layout/UserLayout';
import Card from '@/components/ui/Card';

export default function PengaturanPage() {
  return (
    <UserLayout title="Pengaturan">
      <div className="p-6">
        <Card className="p-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-blue-600 mb-4">Halaman Pengaturan</h1>
            <p className="text-xl mb-6">
              Ini adalah halaman pengaturan sederhana untuk mengelola preferensi pengguna.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg text-left">
              <h2 className="text-lg font-medium mb-2">Fitur yang akan datang:</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Pengaturan profil</li>
                <li>Preferensi notifikasi</li>
                <li>Pengaturan privasi</li>
                <li>Pengaturan tampilan</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </UserLayout>
  );
}