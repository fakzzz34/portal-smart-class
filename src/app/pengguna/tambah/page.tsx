'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';

// Definisikan interface untuk data form
interface FormData {
  name: string;
  email: string;
  role: string;
  phone: string;
  address: string;
  password: string;
  confirmPassword: string;
  bio: string;
}

// Definisikan interface untuk error
interface FormErrors {
  [key: string]: string;
}

export default function TambahPenggunaPage() {
  // State untuk form
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: 'Siswa',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    bio: ''
  });
  
  // State untuk validasi
  const [errors, setErrors] = useState<FormErrors>({});
  
  // Handler untuk perubahan input
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Reset error untuk field ini
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  // Validasi form
  const validateForm = () => {
    const newErrors: FormErrors = {};
    
    // Validasi nama
    if (!formData.name.trim()) {
      newErrors.name = 'Nama tidak boleh kosong';
    }
    
    // Validasi email
    if (!formData.email.trim()) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    
    // Validasi password
    if (!formData.password) {
      newErrors.password = 'Password tidak boleh kosong';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password minimal 8 karakter';
    }
    
    // Validasi konfirmasi password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password tidak sesuai';
    }
    
    // Validasi nomor telepon
    if (formData.phone && !/^\+?[0-9\s-]{10,15}$/.test(formData.phone)) {
      newErrors.phone = 'Format nomor telepon tidak valid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // Handler untuk submit form
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Proses pengiriman data (dalam aplikasi nyata akan mengirim ke API)
      console.log('Data yang dikirim:', formData);
      
      // Reset form setelah berhasil
      setFormData({
        name: '',
        email: '',
        role: 'Siswa',
        phone: '',
        address: '',
        password: '',
        confirmPassword: '',
        bio: ''
      });
      
      // Tampilkan pesan sukses (dalam aplikasi nyata bisa menggunakan toast/alert)
      alert('Pengguna berhasil ditambahkan!');
    }
  };

  return (
    <MainLayout title="Tambah Pengguna Baru">
      <div className="mb-3 sm:mb-4">
        <Link href="/pengguna" className="inline-flex items-center text-sm sm:text-base text-indigo-600 hover:text-indigo-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Kembali ke Daftar Pengguna
        </Link>
      </div>
      
      <Card className="p-4 sm:p-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="md:col-span-2">
              <h2 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">Informasi Dasar</h2>
            </div>
            
            {/* Nama */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-3 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Masukkan nama lengkap"
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>
            
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-3 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="contoh@email.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
            
            {/* Peran */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Peran <span className="text-red-500">*</span></label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Admin">Admin</option>
                <option value="Guru">Guru</option>
                <option value="Siswa">Siswa</option>
              </select>
            </div>
            
            {/* Nomor Telepon */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-3 py-2 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="+62 812-3456-7890"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
            </div>
            
            <div className="md:col-span-2">
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Masukkan alamat lengkap"
              />
            </div>
            
            <div className="md:col-span-2 border-t border-gray-200 pt-4 sm:pt-6 mt-2">
              <h2 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">Keamanan</h2>
            </div>
            
            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-3 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Minimal 8 karakter"
              />
              {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
            </div>
            
            {/* Konfirmasi Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-3 py-2 border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Masukkan password yang sama"
              />
              {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
            </div>
            
            {formData.role === 'Guru' && (
              <div className="md:col-span-2 border-t border-gray-200 pt-4 sm:pt-6 mt-2">
                <h2 className="text-lg sm:text-xl font-medium mb-3 sm:mb-4">Informasi Tambahan</h2>
                
                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">Biografi</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Tuliskan biografi singkat, pengalaman mengajar, atau spesialisasi"
                  ></textarea>
                </div>
              </div>
            )}
            
            <div className="md:col-span-2 border-t border-gray-200 pt-4 sm:pt-6 mt-2 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4">
              <Button variant="outline" type="button" onClick={() => window.history.back()} className="w-full sm:w-auto">
                Batal
              </Button>
              <Button variant="primary" type="submit" className="w-full sm:w-auto">
                Simpan Pengguna
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </MainLayout>
  );
}