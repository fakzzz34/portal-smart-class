'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface UserHeaderProps {
  title?: string;
}

const UserHeader: React.FC<UserHeaderProps> = ({ title = 'Beranda' }) => {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
    if (showLanguageMenu) setShowLanguageMenu(false);
  };

  const toggleLanguageMenu = () => {
    setShowLanguageMenu(!showLanguageMenu);
  };

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
        setShowLanguageMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header 
      style={{
        width: '100%',
        maxWidth: '1780px',
        height: '120px',
        opacity: 1,
        padding: '40px',
        gap: '10px',
        borderBottom: '1px solid #E5EAEE',
      }}
    >
      <div 
        style={{
          width: '100%',
          maxWidth: '1700px',
          height: '60px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: 1,
        }}
      >
        {/* Page Title */}
        <h1 
          style={{
            fontFamily: 'Avenir Next Cyr',
            fontWeight: 700,
            fontStyle: 'normal',
            fontSize: '32px',
            lineHeight: '150%',
            letterSpacing: '0%',
            color: '#000000',
          }}
        >
          {title}
        </h1>

        {/* Right Section: Notification and Profile */}
        <div className="flex items-center space-x-4">
          {/* Notification Icon */}
          <button className="relative p-1">
            <svg
              className="w-6 h-6 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={toggleUserMenu}
              style={{
                width: '296px',
                height: '60px',
                borderRadius: '8px',
                borderWidth: '1px',
                gap: '8px',
                padding: '12px 16px 12px 16px',
                background: '#F5F7F9',
                border: '1px solid #E5E8EB',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div className="w-10 h-10 relative">
                <Image
                  src="/avatar.png.svg"
                  alt="User"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              </div>
              <div className="hidden md:block text-left flex-grow">
                <p className="text-sm font-medium text-gray-800">
                  {user?.name || 'User Portal'}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.email || 'user@example.com'}
                </p>
              </div>
              <svg
                className={`text-gray-500 transform ${showUserMenu ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                style={{ marginLeft: 'auto' }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M6 12h.01M12 12h.01M18 12h.01"
                />
              </svg>
              </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div
                ref={userMenuRef}
                className="absolute right-0 mt-2 w-56 max-w-[224px] bg-white rounded-lg shadow-lg z-10 overflow-hidden"
              >
                <div className="p-3 border-b border-gray-200">
                  <div className="flex items-center">
                    <div className="w-10 h-10 mr-2">
                      <Image
                        src="/avatar.png.svg"
                        alt="User"
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    </div>
                    <div>
                      <p className="text-base font-medium text-gray-800">
                        {user?.name || 'User Portal'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user?.email || 'user@example.com'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="pt-1 pb-0">
                  <Link href="/user/profil">
                    <div className="px-3 py-2 hover:bg-gray-100 flex items-center bg-white text-[#1B1C1E]">
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      <span className="text-sm">Akun</span>
                    </div>
                  </Link>
                  <div
                    className="px-3 py-2 hover:bg-gray-100 flex items-center cursor-pointer bg-white text-[#1B1C1E] border-b border-[#E5EAEE]"
                    onClick={toggleLanguageMenu}
                  >
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 5h12M9 3v4m1.042 9.256A2.962 2.962 0 0112 13a2.962 2.962 0 011.958.256c.526.26.98.677 1.261 1.256.28.579.363 1.28.223 1.927-.14.648-.51 1.255-1.02 1.68a2.963 2.963 0 01-4.844 0c-.51-.425-.88-1.032-1.02-1.68-.14-.647-.057-1.348.223-1.927.281-.579.735-.996 1.261-1.256z"
                      />
                    </svg>
                    <span className="text-sm">Bahasa</span>
                    <svg
                      className={`ml-auto w-4 h-4 transform ${showLanguageMenu ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                  {showLanguageMenu && (
                    <div className="mb-0">
                      <div className="px-3 py-2 hover:bg-gray-100 flex items-center cursor-pointer pl-9 bg-[#F5F7F9] text-[#1B1C1E]">
                        <div className="w-4 h-4 mr-2 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        </div>
                        <span className="text-sm">Indonesia</span>
                      </div>
                      <div className="px-3 py-2 hover:bg-gray-100 flex items-center cursor-pointer pl-9 bg-[#F5F7F9] text-[#1B1C1E]">
                        <div className="w-4 h-4 mr-2 flex items-center justify-center">
                          <Image
                            src="/globe.svg"
                            alt="English"
                            width={12}
                            height={12}
                          />
                        </div>
                        <span className="text-sm">English</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="border-t border-gray-200">
                  <div className="p-2">
                    <div
                      onClick={logout}
                      className="px-3 py-2 bg-[#F44B4B] hover:bg-[#EE6352] text-white rounded-md flex items-center cursor-pointer"
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      <span className="text-sm">Log out</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default UserHeader;