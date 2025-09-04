'use client';

import React from 'react';
import Card from '@/components/ui/Card';

const TotalKehadiran: React.FC = () => {
  return (
    <Card className="h-full">
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-bold">Total Kehadiran</h2>
          <div className="text-blue-600 font-medium">26/30 Sesi</div>
        </div>
        
        <div className="flex mb-4">
          <button className="flex-1 py-2 bg-white text-center font-medium rounded-l-lg border border-gray-200 bg-white">
            Mingguan
          </button>
          <button className="flex-1 py-2 bg-gray-100 text-center font-medium rounded-r-lg border border-gray-200 text-gray-500">
            Bulanan
          </button>
        </div>
        
        <div className="flex-grow flex flex-col items-center justify-center mb-4">
          <div className="relative w-32 h-32">
            {/* Pie chart - simplified version */}
            <div className="absolute inset-0 rounded-full bg-blue-500"></div>
            <div 
              className="absolute bg-yellow-400" 
              style={{
                width: '32px',
                height: '32px',
                top: '0',
                right: '0',
                borderRadius: '0 16px 0 0'
              }}
            ></div>
            <div 
              className="absolute bg-red-400" 
              style={{
                width: '16px',
                height: '16px',
                top: '0',
                right: '32px',
                borderRadius: '16px 0 0 0'
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white">
              87%
            </div>
          </div>
          
          <div className="flex justify-center mt-4 space-x-4">
            <div className="flex items-center">
              <div className="w-3 h-6 bg-blue-500 mr-2"></div>
              <div>
                <div className="font-medium">Hadir</div>
                <div className="text-blue-500 font-bold">87%</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-6 bg-yellow-400 mr-2"></div>
              <div>
                <div className="font-medium">Izin</div>
                <div className="text-yellow-400 font-bold">10%</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-6 bg-red-400 mr-2"></div>
              <div>
                <div className="font-medium">Alpa</div>
                <div className="text-red-400 font-bold">3%</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-green-600 mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          <span>Naik 5% dari minggu lalu</span>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500">Status: <span className="text-green-600 font-medium">Baik</span></div>
          <button className="text-blue-600 text-sm font-medium">Lihat Detail Minggu ini</button>
        </div>
      </div>
    </Card>
  );
};

export default TotalKehadiran;