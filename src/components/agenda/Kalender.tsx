"use client";

import React, { useState } from "react";
import Card from "@/components/ui/Card";

interface KalenderProps {
    onDateSelect?: (date: number) => void;
}

const Kalender: React.FC<KalenderProps> = ({ onDateSelect }) => {
    const [currentMonth, setCurrentMonth] = useState("Januari");
    const [currentYear, setCurrentYear] = useState(2025);
    const [selectedDate, setSelectedDate] = useState<number | null>(8); // Default selected date

    // Data dummy untuk kalender
    const daysOfWeek = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"];
    const daysInMonth = 31;
    const startDay = 1; // 0 = Minggu, 1 = Senin, dst.

    // Data dummy untuk event
    const events: Record<number, string[]> = {
        1: ["Mulai Ujian Semester Ganjil"],
        8: ["Libur Ujian Semester Genap 2024"],
        12: ["Libur Ujian Semester Genap 2024", "Piknik Bersama Dosen"],
        13: ["Libur Ujian Semester Genap 2024"],
        14: ["Libur Ujian Semester Genap 2024"],
        15: ["Libur Ujian Semester Genap 2024"],
        16: ["Libur Ujian Semester Genap 2024"],
        17: ["Libur Ujian Semester Genap 2024"],
        18: ["Libur Ujian Semester Genap 2024"],
        19: ["Libur Ujian Semester Genap 2024"],
        20: ["Libur Ujian Semester Genap 2024"],
        21: ["Libur Ujian Semester Genap 2024"],
        22: ["Libur Ujian Semester Genap 2024"],
        23: ["Libur Ujian Semester Genap 2024"],
        27: ["Piknik Bersama Dosen"],
    };

    // Fungsi untuk menghasilkan array hari dalam bulan
    const generateCalendarDays = () => {
        const days = [];
        const totalCells = 42; // 6 baris x 7 kolom

        // Tambahkan hari-hari dari bulan sebelumnya
        for (let i = 0; i < startDay; i++) {
            days.push({
                day: daysInMonth - startDay + i + 1,
                currentMonth: false,
                events: [],
            });
        }

        // Tambahkan hari-hari dari bulan ini
        for (let i = 1; i <= daysInMonth; i++) {
            days.push({
                day: i,
                currentMonth: true,
                events: events[i] || [],
            });
        }

        // Tambahkan hari-hari dari bulan berikutnya
        const remainingCells = totalCells - days.length;
        for (let i = 1; i <= remainingCells; i++) {
            days.push({
                day: i,
                currentMonth: false,
                events: [],
            });
        }

        return days;
    };

    const calendarDays = generateCalendarDays();

    // Fungsi untuk mengelompokkan hari-hari menjadi minggu-minggu
    const groupDaysIntoWeeks = (days: any[]) => {
        const weeks = [];
        for (let i = 0; i < days.length; i += 7) {
            weeks.push(days.slice(i, i + 7));
        }
        return weeks;
    };

    const weeks = groupDaysIntoWeeks(calendarDays);

    const handlePrevMonth = () => {
        // Implementasi untuk bulan sebelumnya
        // Untuk demo, kita hanya menampilkan alert
        alert("Navigasi ke bulan sebelumnya");
    };

    const handleNextMonth = () => {
        // Implementasi untuk bulan berikutnya
        // Untuk demo, kita hanya menampilkan alert
        alert("Navigasi ke bulan berikutnya");
    };

    const handleDateClick = (day: number, currentMonth: boolean) => {
        if (currentMonth) {
            setSelectedDate(day);
            if (onDateSelect) {
                onDateSelect(day);
            }
        }
    };

    const renderEventBadge = (events: string[]) => {
        if (events.length === 0) return null;

        // Menampilkan badge untuk event pertama saja
        const event = events[0];
        let badgeClass = "";

        if (event.includes("Libur")) {
            badgeClass = "bg-blue-500 text-white";
        } else if (event.includes("Piknik")) {
            badgeClass = "bg-green-500 text-white";
        } else {
            badgeClass = "bg-yellow-500 text-white";
        }

        return (
            <div
                className={`text-xs px-1 py-0.5 rounded-sm mt-1 truncate ${badgeClass}`}
            >
                {event}
            </div>
        );
    };

    return (
        <Card className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                {/* Dropdown Tahun Ajaran & Semester - kiri */}
                <div className="flex gap-4 w-full md:w-auto">
                    <div className="h-[42px] rounded-[8px] border border-[#E5EAEE] bg-white px-[16px] py-[12px] flex items-center gap-[8px] w-[132px]">
                        <span>2024/2025</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                    <div className="h-[42px] rounded-[8px] border border-[#E5EAEE] bg-white px-[16px] py-[12px] flex items-center gap-[8px] w-[132px]">
                        <span>Ganjil</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </div>
                </div>

                {/* Navigasi bulan - tengah */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={handlePrevMonth}
                        className="w-[40px] h-[40px] rounded-[8px] border border-[#E5EAEE] bg-white p-[8px] flex items-center justify-center"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#5D5E62"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>
                    <h2 className="text-xl font-bold px-2">
                        {currentMonth} {currentYear}
                    </h2>
                    <button
                        onClick={handleNextMonth}
                        className="w-[40px] h-[40px] rounded-[8px] border border-[#E5EAEE] bg-white p-[8px] flex items-center justify-center"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#5D5E62"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </div>

                {/* Tombol Buat Event - kanan */}
                <button className="h-[42px] rounded-[8px] border border-[#E5EAEE] bg-white px-[16px] py-[12px] flex items-center gap-[8px] w-[128px]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    <span>Buat Event</span>
                </button>
            </div>

            <div className="grid grid-cols-7 gap-1">
                {/* Header hari */}
                {daysOfWeek.map((day, index) => (
                    <div
                        key={index}
                        className="text-center font-medium text-sm py-2"
                    >
                        {day}
                    </div>
                ))}

                {/* Sel kalender */}
                {weeks.map((week, weekIndex) => (
                    <React.Fragment key={weekIndex}>
                        {week.map((day: any, dayIndex: number) => (
                            <div
                                key={dayIndex}
                                className={`
                  min-h-[60px] p-1 border border-gray-100 
                  ${!day.currentMonth ? "text-gray-400 bg-gray-50" : ""}
                  ${
                      day.currentMonth && selectedDate === day.day
                          ? "bg-blue-100 border-blue-300"
                          : ""
                  }
                  ${
                      day.currentMonth && day.day === new Date().getDate()
                          ? "font-bold"
                          : ""
                  }
                `}
                                onClick={() =>
                                    handleDateClick(day.day, day.currentMonth)
                                }
                            >
                                <div className="text-right">{day.day}</div>
                                {day.currentMonth &&
                                    renderEventBadge(day.events)}
                            </div>
                        ))}
                    </React.Fragment>
                ))}
            </div>
        </Card>
    );
};

export default Kalender;
