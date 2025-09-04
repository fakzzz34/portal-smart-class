'use client';

import React from 'react';
import Card from '@/components/ui/Card';

const ClassroomImage: React.FC = () => {
  return (
    <Card className="h-full flex items-center justify-center">
      <div className="text-center text-gray-400">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 w-full h-full flex items-center justify-center">
          <p>Gambar kelas akan ditampilkan di sini</p>
        </div>
      </div>
    </Card>
  );
};

export default ClassroomImage;