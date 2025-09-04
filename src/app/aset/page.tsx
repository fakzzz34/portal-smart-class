'use client';

import React from 'react';
import UserLayout from '@/components/layout/UserLayout';
import Card from '@/components/ui/Card';

export default function AsetPage() {
  return (
    <UserLayout title="Aset">
      <div className="p-6">
        <Card className="p-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-blue-600 mb-4">Halaman Aset</h1>
            <p className="text-xl mb-6">
              Ini adalah halaman aset sederhana untuk mengelola aset pembelajaran.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg text-left">
              <h2 className="text-lg font-medium mb-2">Fitur yang akan datang:</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Daftar materi pembelajaran</li>
                <li>Dokumen dan file</li>
                <li>Media pembelajaran</li>
                <li>Pengelolaan aset digital</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </UserLayout>
  );
}