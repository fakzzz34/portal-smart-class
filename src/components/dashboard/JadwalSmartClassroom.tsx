'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Image from 'next/image';

interface Participant {
  id: number;
  name: string;
  avatar: string;
}

interface Activity {
  id: number;
  time: string;
  title: string;
  instructor: {
    name: string;
    avatar: string;
  };
}

interface DayActivity {
  date: number;
  day: string;
  isActive?: boolean;
  activities?: Activity[];
}

const JadwalSmartClassroom: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('Smartclass 1');
  const [selectedDay, setSelectedDay] = useState<number>(18);
  
  const participants: Participant[] = [
    { id: 1, name: 'Participant 1', avatar: '/avatar1.jpg' },
    { id: 2, name: 'Participant 2', avatar: '/avatar2.jpg' },
    { id: 3, name: 'Participant 3', avatar: '/avatar3.jpg' },
    { id: 4, name: 'Participant 4', avatar: '/avatar4.jpg' },
    { id: 5, name: 'Participant 5', avatar: '/avatar5.jpg' },
    { id: 6, name: 'Participant 6', avatar: '/avatar6.jpg' },
    { id: 7, name: 'Participant 7', avatar: '/avatar7.jpg' },
    { id: 8, name: 'Participant 8', avatar: '/avatar8.jpg' },
  ];
  
  const days: DayActivity[] = [
    { date: 16, day: 'Sen' },
    { date: 17, day: 'Sel' },
    { date: 18, day: 'Rab', isActive: true },
    { date: 19, day: 'Kam' },
    { date: 20, day: 'Jum' },
    { date: 21, day: 'Sab' },
    { date: 22, day: 'Min' },
  ];
  
  const activities: Activity[] = [
    {
      id: 1,
      time: '09.00',
      title: 'Kunjungan Lapangan melihat Satuan Penanggulangan Teror yang dimiliki oleh TNI',
      instructor: {
        name: 'Alvian Simanjuntak',
        avatar: '/avatar1.jpg'
      }
    },
    {
      id: 2,
      time: '08.00',
      title: 'Konsep dan Program Kesiapsiagaan Nasional',
      instructor: {
        name: 'Alvian Simanjuntak',
        avatar: '/avatar1.jpg'
      }
    },
    {
      id: 3,
      time: '10.00',
      title: 'Kunjungan Lapangan melihat Satuan Penanggulangan Teror yang dimiliki oleh TNI',
      instructor: {
        name: 'Alvian Simanjuntak',
        avatar: '/avatar1.jpg'
      }
    },
  ];

  return (
    <Card className="h-full">
      <div className="flex flex-col h-full">
        <div className="mb-4">
          <h2 className="text-2xl font-bold mb-1">Jadwal</h2>
          <p className="text-xl">Smart Classroom</p>
        </div>
        
        {/* Class Selector */}
        <div className="mb-6">
          <div className="relative w-full">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg appearance-none focus:outline-none"
            >
              <option value="Smartclass 1">Smartclass 1</option>
              <option value="Smartclass 2">Smartclass 2</option>
              <option value="Smartclass 3">Smartclass 3</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Participants */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">Peserta</h3>
          <div className="flex -space-x-2 overflow-hidden">
            {participants.map((participant) => (
              <div key={participant.id} className="inline-block h-10 w-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                {/* Placeholder for actual avatar images */}
                <div className="h-full w-full bg-blue-200"></div>
              </div>
            ))}
            <div className="inline-flex items-center justify-center h-10 w-10 rounded-full border-2 border-white bg-blue-500 text-white font-medium">
              +5
            </div>
          </div>
        </div>
        
        {/* Calendar Days */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">Aktivitas</h3>
          <div className="text-right mb-1 text-sm">18 Desember 2025</div>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <button
                key={day.date}
                onClick={() => setSelectedDay(day.date)}
                className={`flex flex-col items-center justify-center p-2 rounded-lg ${day.isActive ? 'bg-blue-500 text-white' : 'bg-white border border-gray-200'}`}
              >
                <div className="text-lg font-bold">{day.date}</div>
                <div className="text-xs">{day.day}</div>
              </button>
            ))}
          </div>
        </div>
        
        {/* Activities */}
        <div className="flex-grow overflow-auto">
          {activities.map((activity) => (
            <div key={activity.id} className="mb-4 flex">
              <div className="mr-4 text-right">
                <div className="text-lg font-bold">{activity.time}</div>
                <div className="text-xs text-gray-500">WIB</div>
              </div>
              <div className="flex-grow bg-white rounded-lg border border-gray-100 p-4">
                <div className="font-medium mb-2">{activity.title}</div>
                <div className="flex items-center">
                  <div className="h-6 w-6 rounded-full bg-red-500 mr-2"></div>
                  <div className="text-sm">{activity.instructor.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default JadwalSmartClassroom;