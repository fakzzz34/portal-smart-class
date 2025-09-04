'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import UserLayout from '@/components/layout/UserLayout';
import Card from '@/components/ui/Card';

export default function UserBerandaPage() {
  const { user } = useAuth();

  return (
    <UserLayout title="Beranda User">
      <div className="p-6">
        <Card className="p-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-blue-600 mb-4">Selamat Datang</h1>
            <p className="text-xl mb-6">
              Halo, <span className="font-semibold">{user?.name}</span>! Selamat datang di Portal Smart Class.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg text-left">
              <h2 className="text-lg font-medium mb-2">Informasi Akun:</h2>
              <ul className="space-y-2">
                <li><span className="font-medium">Nama:</span> {user?.name}</li>
                <li><span className="font-medium">Email:</span> {user?.email}</li>
                <li><span className="font-medium">Role:</span> {user?.role}</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </UserLayout>
  );
}