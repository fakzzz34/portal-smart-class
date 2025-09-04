'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import Image from 'next/image';
import UserSidebar from './UserSidebar';
import UserHeader from './UserHeader';

interface UserLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const UserLayout: React.FC<UserLayoutProps> = ({
  children,
  title = 'Beranda',
}) => {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <UserSidebar />

      {/* Main content */}
      <div className="flex-1 ml-[140px]">
        <UserHeader title={title} />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default UserLayout;