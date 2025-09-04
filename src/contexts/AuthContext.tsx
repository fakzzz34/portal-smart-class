'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';

type User = {
  email: string;
  name: string;
  role: string;
  isLoggedIn: boolean;
} | null;

type AuthContextType = {
  user: User;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Cek apakah user sudah login saat aplikasi dimuat
  useEffect(() => {
    const checkUserLoggedIn = () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkUserLoggedIn();
  }, []);

  // Redirect berdasarkan status login dan role
  useEffect(() => {
    if (isLoading) return;

    // Daftar halaman autentikasi yang tidak memerlukan redirect
    const authPages = [
      '/auth/signin',
      '/auth/forgot-password',
      '/auth/verify-code',
      '/auth/reset-password'
    ];

    // Jika user belum login dan bukan di halaman autentikasi, redirect ke signin
    if (!user?.isLoggedIn && !authPages.includes(pathname)) {
      router.push('/auth/signin', { scroll: false });
      return;
    }

    // Jika user sudah login
    if (user?.isLoggedIn) {
      // Jika user berada di halaman autentikasi, redirect ke halaman sesuai role
      if (authPages.includes(pathname)) {
        if (user.role === 'admin') {
          router.push('/admin/dashboard', { scroll: false });
        } else if (user.role === 'user') {
          router.push('/', { scroll: false });
        }
        return;
      }

      // Jika user dengan role user mencoba mengakses halaman admin
      if (user.role === 'user' && pathname.startsWith('/admin/')) {
        router.push('/', { scroll: false });
        return;
      }

      // Jika user dengan role admin mencoba mengakses halaman root (yang sekarang untuk user)
      if (user.role === 'admin' && pathname === '/') {
        router.push('/admin/dashboard', { scroll: false });
        return;
      }
    }
  }, [user, isLoading, pathname, router]);

  // Fungsi login
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    try {
      // Dummy authentication
      // Dalam implementasi nyata, ini akan memanggil API
      return new Promise((resolve) => {
        setTimeout(() => {
          if (email === 'admin@example.com' && password === 'password') {
            const userData = {
              email,
              name: 'Admin User',
              role: 'admin',
              isLoggedIn: true
            };
            
            // Simpan ke state dan localStorage
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            setIsLoading(false);
            router.push('/admin/dashboard', { scroll: false });
            resolve(true);
          } else if (email === 'user@example.com' && password === 'password') {
            const userData = {
              email,
              name: 'Regular User',
              role: 'user',
              isLoggedIn: true
            };
            
            // Simpan ke state dan localStorage
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            setIsLoading(false);
            router.push('/', { scroll: false });
            resolve(true);
          } else {
            setIsLoading(false);
            resolve(false);
          }
        }, 1000); // Simulasi delay network
      });
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };

  // Fungsi logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    router.push('/auth/signin', { scroll: false });
  };

  const value = {
    user,
    login,
    logout,
    isLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}