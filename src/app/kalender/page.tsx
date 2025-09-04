'use client';

import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function KalenderPage() {
  // State untuk bulan dan tahun yang ditampilkan
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  
  // Data nama bulan
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  
  // Data nama hari
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  
  // Data acara/jadwal
  const events = [
    { id: 1, date: new Date(2023, 10, 10), title: 'Matematika - Persamaan Kuadrat', time: '09:00 - 11:00', type: 'Kelas' },
    { id: 2, date: new Date(2023, 10, 10), title: 'Bahasa Indonesia - Teks Eksplanasi', time: '13:30 - 15:00', type: 'Kelas' },
    { id: 3, date: new Date(2023, 10, 12), title: 'IPA - Sistem Tata Surya', time: '10:15 - 12:15', type: 'Kelas' },
    { id: 4, date: new Date(2023, 10, 12), title: 'Bahasa Inggris - Present Perfect Tense', time: '14:00 - 15:30', type: 'Kelas' },
    { id: 5, date: new Date(2023, 10, 15), title: 'Quiz Matematika', time: '09:00 - 10:00', type: 'Quiz' },
    { id: 6, date: new Date(2023, 10, 17), title: 'Rapat Orang Tua', time: '15:00 - 16:30', type: 'Rapat' },
    { id: 7, date: new Date(2023, 10, 20), title: 'Ujian Tengah Semester', time: '08:00 - 12:00', type: 'Ujian' },
    { id: 8, date: new Date(2023, 10, 25), title: 'Presentasi Proyek IPA', time: '13:00 - 15:00', type: 'Presentasi' },
  ];
  
  // Fungsi untuk mendapatkan jumlah hari dalam bulan
  const getDaysInMonth = (year: number, month: number): number => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  // Fungsi untuk mendapatkan hari pertama dalam bulan (0 = Minggu, 1 = Senin, dst)
  const getFirstDayOfMonth = (year: number, month: number): number => {
    return new Date(year, month, 1).getDay();
  };
  
  // Fungsi untuk bulan sebelumnya
  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };
  
  // Fungsi untuk bulan berikutnya
  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  
  // Fungsi untuk kembali ke bulan saat ini
  const goToToday = () => {
    setCurrentMonth(new Date().getMonth());
    setCurrentYear(new Date().getFullYear());
  };
  
  // Mendapatkan jumlah hari dalam bulan saat ini
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  
  // Mendapatkan hari pertama dalam bulan saat ini
  const firstDayOfMonth = getFirstDayOfMonth(currentYear, currentMonth);
  
  // Membuat array untuk tanggal dalam bulan
  const calendarDays = [];
  
  // Menambahkan hari kosong untuk hari sebelum hari pertama bulan
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  
  // Menambahkan semua hari dalam bulan
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }
  
  // Fungsi untuk mendapatkan acara pada tanggal tertentu
  const getEventsForDate = (day: number | null) => {
    if (!day) return [];
    
    const date = new Date(currentYear, currentMonth, day);
    return events.filter(event => 
      event.date.getDate() === date.getDate() && 
      event.date.getMonth() === date.getMonth() && 
      event.date.getFullYear() === date.getFullYear()
    );
  };
  
  // Fungsi untuk mendapatkan warna badge berdasarkan tipe acara
  const getEventBadgeVariant = (type: string): 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default' => {
    switch (type) {
      case 'Kelas':
        return 'primary';
      case 'Quiz':
        return 'warning';
      case 'Ujian':
        return 'danger';
      case 'Rapat':
        return 'default';
      case 'Presentasi':
        return 'success';
      default:
        return 'primary';
    }
  };
  
  // Mendapatkan tanggal hari ini
  const today = new Date();
  const isToday = (day: number | null): boolean => {
    return day === today.getDate() && 
           currentMonth === today.getMonth() && 
           currentYear === today.getFullYear();
  };

  return (
    <MainLayout title="Kalender">
      {/* Header Kalender */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#1B1C1E]">{monthNames[currentMonth]} {currentYear}</h1>
          <p className="text-gray-500">Jadwal pembelajaran dan kegiatan</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-start">
          <Button variant="outline" size="sm" onClick={prevMonth}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </Button>
          <Button variant="outline" size="sm" onClick={goToToday}>
            Hari Ini
          </Button>
          <Button variant="outline" size="sm" onClick={nextMonth}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </Button>
        </div>
      </div>
      
      {/* Tampilan Kalender */}
      <Card className="mb-8">
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {/* Header hari */}
          {dayNames.map((day, index) => (
            <div key={index} className="bg-white p-1 sm:p-2 text-center text-xs sm:text-sm font-medium text-gray-500">
              {typeof window !== 'undefined' && window.innerWidth < 640 ? day.charAt(0) : day}
            </div>
          ))}
          
          {/* Sel kalender */}
          {calendarDays.map((day, index) => {
            const events = getEventsForDate(day);
            const hasEvents = events.length > 0;
            
            return (
              <div 
                key={index} 
                className={`bg-white min-h-[80px] sm:min-h-[120px] p-1 sm:p-2 ${isToday(day) ? 'bg-indigo-50' : ''}`}
              >
                {day && (
                  <>
                    <div className="flex justify-between items-start">
                      <span className={`inline-block w-5 h-5 sm:w-6 sm:h-6 text-center text-xs sm:text-sm text-[#5D5E62] ${isToday(day) ? 'bg-indigo-600 text-white rounded-full' : ''}`}>
                        {day}
                      </span>
                      {hasEvents && (
                        <span className="text-[10px] sm:text-xs font-medium text-indigo-600">
                          {events.length} acara
                        </span>
                      )}
                    </div>
                    <div className="mt-1 sm:mt-2 space-y-1 max-h-[60px] sm:max-h-[80px] overflow-y-auto">
                      {events.slice(0, typeof window !== 'undefined' && window.innerWidth < 640 ? 2 : 3).map((event) => (
                        <div key={event.id} className="text-[10px] sm:text-xs p-0.5 sm:p-1 rounded bg-gray-50 border-l-2 border-indigo-500">
                          <div className="font-medium truncate">{event.title}</div>
                          <div className="text-gray-500 hidden sm:block">{event.time}</div>
                        </div>
                      ))}
                      {events.length > (typeof window !== 'undefined' && window.innerWidth < 640 ? 2 : 3) && (
                        <div className="text-[10px] sm:text-xs text-indigo-600 font-medium">
                          +{events.length - (typeof window !== 'undefined' && window.innerWidth < 640 ? 2 : 3)} lainnya
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>
      
      {/* Daftar Acara Hari Ini */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Acara Hari Ini</h2>
        <Card>
          {getEventsForDate(today.getDate()).length > 0 ? (
            <div className="divide-y divide-gray-200">
              {getEventsForDate(today.getDate()).map((event) => (
                <div key={event.id} className="p-4 flex flex-col sm:flex-row items-start">
                  <div className="mb-2 sm:mb-0 sm:mr-4 text-left sm:text-center">
                    <div className="text-xl font-bold text-indigo-600 inline sm:block">
                      {event.time.split(' - ')[0]}
                    </div>
                    <div className="text-xs text-gray-500 inline sm:block ml-1 sm:ml-0">
                      {event.time.split(' - ')[1]}
                    </div>
                  </div>
                  <div className="flex-1 mb-2 sm:mb-0">
                    <h3 className="font-medium text-sm sm:text-base">{event.title}</h3>
                    <div className="mt-1">
                      <Badge 
                        variant={getEventBadgeVariant(event.type)}
                        size="sm"
                      >
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full sm:w-auto mt-2 sm:mt-0">
                    Detail
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 sm:p-8 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-12 sm:w-12 mx-auto text-gray-400 mb-2 sm:mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1">Tidak Ada Acara Hari Ini</h3>
              <p className="text-sm sm:text-base text-gray-500">Nikmati waktu luang Anda atau gunakan untuk belajar mandiri.</p>
              <Button variant="primary" className="mt-3 sm:mt-4 w-full sm:w-auto">
                Tambah Acara
              </Button>
            </div>
          )}
        </Card>
      </div>
      
      {/* Acara Mendatang */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Acara Mendatang</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {events
            .filter(event => new Date(event.date) > today)
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(0, 4)
            .map((event) => (
              <Card key={event.id} className="p-4">
                <div className="flex flex-col sm:flex-row items-start">
                  <div className="w-full sm:w-12 h-12 bg-indigo-100 rounded-lg flex flex-row sm:flex-col items-center justify-center mb-3 sm:mb-0 sm:mr-4 text-indigo-800 p-2 sm:p-0">
                    <span className="text-sm font-bold mr-1 sm:mr-0">{event.date.getDate()}</span>
                    <span className="text-xs">{monthNames[event.date.getMonth()].substring(0, 3)}</span>
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="font-medium text-sm sm:text-base mb-1">{event.title}</h3>
                    <div className="text-xs sm:text-sm text-gray-500 mb-2">{event.time}</div>
                    <Badge 
                      variant={getEventBadgeVariant(event.type)}
                      size="sm"
                    >
                      {event.type}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))
          }
        </div>
      </div>
    </MainLayout>
  );
}