'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import AuthLayout from '@/components/layout/AuthLayout';

export default function VerifyCodePage() {
  const router = useRouter();
  const [verificationCode, setVerificationCode] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Refs untuk input kode
  const inputRefs = useRef<(HTMLInputElement | null)[]>(Array(6).fill(null));
  
  // Fokus ke input pertama saat halaman dimuat
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleInputChange = (index: number, value: string) => {
    // Hanya menerima angka
    if (!/^\d*$/.test(value)) return;
    
    // Update state dengan nilai baru
    const newVerificationCode = [...verificationCode];
    newVerificationCode[index] = value;
    setVerificationCode(newVerificationCode);
    
    // Jika input tidak kosong dan bukan input terakhir, pindah ke input berikutnya
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Jika tombol backspace ditekan dan input kosong, pindah ke input sebelumnya
    if (e.key === 'Backspace' && verificationCode[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validasi kode
    const code = verificationCode.join('');
    if (code.length !== 6) {
      setError('Kode verifikasi harus 6 digit');
      setIsLoading(false);
      return;
    }

    try {
      // Simulasi verifikasi kode
      setTimeout(() => {
        // Untuk demo, anggap kode 123456 adalah valid
        if (code === '123456') {
          // Redirect ke halaman reset password menggunakan router.push dengan opsi scroll: false
          router.push('/auth/reset-password', { scroll: false });
        } else {
          setError('Kode verifikasi tidak valid');
        }
        setIsLoading(false);
      }, 1500);
    } catch (err) {
      setError('Terjadi kesalahan saat memverifikasi kode');
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Masukan Kode"
      subtitle="Kami telah mengirim kode verifikasi ke\nemail anda."
    >
      {/* Error message */}
          {error && (
            <div className="mt-4 p-2 bg-red-100 text-red-700 text-sm rounded-md w-full text-center">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="mt-6 w-full">
            <div className="space-y-6">
              {/* Verification code inputs */}
              <div className="flex justify-between space-x-2">
                {verificationCode.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => { inputRefs.current[index] = el; }}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                ))}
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
                  {isLoading ? 'Memproses...' : 'Konfirmasi'}
                </Button>
              </div>
              
              {/* Back to login */}
              <div className="text-center">
                <button 
                  onClick={() => router.push('/auth/signin', { scroll: false })}
                  className="text-sm text-blue-600 hover:text-blue-500 border-none bg-transparent cursor-pointer"
                >
                  Kembali ke halaman login
                </button>
              </div>
            </div>
          </form>
    </AuthLayout>
  );
}