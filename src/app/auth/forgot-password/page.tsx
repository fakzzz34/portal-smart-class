'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import AuthLayout from '@/components/layout/AuthLayout';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setIsLoading(true);

    // Validasi sederhana
    if (!email) {
      setEmailError('Email harus diisi');
      setIsLoading(false);
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Format email tidak valid');
      setIsLoading(false);
      return;
    }

    try {
      // Simulasi pengiriman kode verifikasi
      setTimeout(() => {
        // Redirect ke halaman verifikasi kode menggunakan router.push dengan opsi scroll: false
        router.push('/auth/verify-code', { scroll: false });
        setIsLoading(false);
      }, 1500);
    } catch (err) {
      setEmailError('Terjadi kesalahan saat mengirim kode verifikasi');
      setIsLoading(false);
    }
  };


  return (
    <AuthLayout
      title="Lupa Password"
      subtitle="Masukan Email Anda, akan dikirim\nkode verifikasi di email."
    >
      {isSuccess ? (
            <div className="mt-6 w-full">
              <div className="p-4 bg-green-50 text-green-700 rounded-md text-center mb-6">
                Kode verifikasi telah dikirim ke email Anda. Silakan periksa kotak masuk atau folder spam Anda.
              </div>
              <Button
                type="button"
                variant="primary"
                fullWidth
                className="py-2"
                onClick={() => router.push('/auth/signin', { scroll: false })}
              >
                Kembali ke Halaman Login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 w-full">
              <div className="space-y-4">
                {/* Email field */}
                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className={`block w-full pl-10 pr-3 py-2 border rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none sm:text-sm ${emailError ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
                    />
                  </div>
                  {emailError && (
                    <p className="mt-1 text-sm text-red-500">
                      {emailError}
                    </p>
                  )}
                </div>
                
                {/* Submit button */}
                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    className="py-2"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Memproses...' : 'Kirim'}
                  </Button>
                </div>
                
                {/* Back to login */}
                <div className="text-center">
                  <button 
                    onClick={() => router.push('/auth/signin')}
                    className="text-sm text-blue-600 hover:text-blue-500 border-none bg-transparent cursor-pointer"
                  >
                    Kembali ke halaman login
                  </button>
                </div>
              </div>
            </form>
          )}
    </AuthLayout>
  );
}