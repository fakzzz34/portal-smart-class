'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import UserLayout from '@/components/layout/UserLayout';
import Card from '@/components/ui/Card';

export default function UserProfilPage() {
  const { user } = useAuth();

  return (
    <UserLayout title="Profil Pengguna">
      <div className="p-6">
        <Card className="p-8 max-w-3xl mx-auto">
          <div className="text-center mb-6">
            <div className="inline-block h-24 w-24 rounded-full overflow-hidden bg-gray-200">
              <svg className="h-full w-full text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-900">{user?.name}</h1>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium mb-4">Informasi Akun</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Nama</span>
                <span className="font-medium">{user?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email</span>
                <span className="font-medium">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Role</span>
                <span className="font-medium capitalize">{user?.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                <span className="font-medium text-green-600">Aktif</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </UserLayout>
  );
}