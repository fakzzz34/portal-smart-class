'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BreadcrumbProps {
  className?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ className = '' }) => {
  const pathname = usePathname();
  
  // Jika di halaman root, tidak perlu menampilkan breadcrumb
  if (pathname === '/') {
    return null;
  }

  // Memecah path menjadi segmen
  const segments = pathname.split('/').filter(Boolean);
  
  // Membuat array untuk breadcrumb items
  const breadcrumbItems = [
    { label: 'Beranda', path: '/' },
    ...segments.map((segment, index) => {
      // Membuat path untuk segmen ini
      const path = `/${segments.slice(0, index + 1).join('/')}`;
      
      // Mengubah format segmen menjadi label yang lebih mudah dibaca
      let label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
      
      // Jika segmen adalah ID (seperti [id]), gunakan label generik
      if (segment.match(/^\[.*\]$/)) {
        label = 'Detail';
      }
      
      return { label, path };
    }),
  ];

  return (
    <nav aria-label="breadcrumb" className={`text-sm ${className}`}>
      <ol className="flex items-center space-x-2">
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          
          return (
            <li key={item.path} className="flex items-center">
              {index > 0 && (
                <span className="mx-2 text-gray-400">&gt;</span>
              )}
              
              {isLast ? (
                <span className="text-gray-600 font-medium">{item.label}</span>
              ) : (
                <Link 
                  href={item.path}
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;