'use client';

import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import StatCard from "@/components/ui/StatCard";
import LineChart from "@/components/ui/LineChart";
import Timer from "@/components/ui/Timer";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import CourseScrollContainer from "@/components/ui/CourseScrollContainer";
import Image from "next/image";
import Link from "next/link";

export default function AdminDashboard() {
    // Data untuk statistik
    const statsData = [
        {
            title: "Tugas Berjalan",
            value: "8",
            subtitle: "Proses",
            trend: { value: 10, isPositive: true },
            color: "blue",
        },
        {
            title: "Tugas Selesai",
            value: "12",
            subtitle: "Selesai",
            trend: { value: 45, isPositive: true },
            color: "green",
        },
        {
            title: "Tugas Terjadwal",
            value: "14",
            subtitle: "Jadwal",
            trend: { value: 50, isPositive: true },
            color: "orange",
        },
        {
            title: "Kelas Selesai",
            value: "5/10",
            subtitle: "Kelas",
            color: "purple",
        },
    ];

    // Data untuk grafik
    const chartData = {
        data: [2.5, 3.8, 2.1, 4.5, 3.2, 5.0, 3.7],
        labels: [
            "Senin",
            "Selasa",
            "Rabu",
            "Kamis",
            "Jumat",
            "Sabtu",
            "Minggu",
        ],
    };

    // Data untuk lanjutkan pelajaran
    const courseData = [
        {
            id: 1,
            title: "Bidang Studi Pengetahuan",
            image: "/course1.jpg.svg",
            subBidang: 5,
            materi: 30,
            quiz: 30,
        },
        {
            id: 2,
            title: "Bidang Studi Pengetahuan",
            image: "/course2.jpg.svg",
            subBidang: 5,
            materi: 30,
            quiz: 30,
        },
        {
            id: 3,
            title: "Bidang Studi Pengetahuan",
            image: "/course3.jpg.svg",
            subBidang: 5,
            materi: 30,
            quiz: 30,
        },
        {
            id: 4,
            title: "Bidang Studi Pengetahuan",
            image: "/course4.jpg.svg",
            subBidang: 5,
            materi: 30,
            quiz: 30,
        },
        {
            id: 5,
            title: "Bidang Studi Pengetahuan",
            image: "/course5.jpg.svg",
            subBidang: 5,
            materi: 30,
            quiz: 30,
        },
    ];

    return (
        <MainLayout title="Dashboard Admin">
            <Container>
                {/* Statistik */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {statsData.map((stat, index) => (
                        <StatCard
                            key={index}
                            title={stat.title}
                            value={stat.value}
                            subtitle={stat.subtitle}
                            trend={stat.trend}
                            color={stat.color}
                        />
                    ))}
                </div>

                {/* Grafik dan Durasi Belajar */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    <Card className="lg:col-span-2 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-semibold">Durasi Belajar</h2>
                            <div className="flex space-x-2">
                                <Badge variant="primary">Minggu Ini</Badge>
                                <Badge variant="default">Bulan Ini</Badge>
                            </div>
                        </div>
                        <LineChart data={chartData.data} labels={chartData.labels} />
                    </Card>

                    <Card className="p-6">
                        <h2 className="text-lg font-semibold mb-6">Durasi Belajar</h2>
                        <div className="flex justify-center mb-6">
                            <Timer hours={12} minutes={45} />
                        </div>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-medium">Target Belajar</span>
                                    <span className="text-sm font-medium">75%</span>
                                </div>
                                <ProgressBar progress={75} color="blue" />
                            </div>
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-medium">Sertifikat</span>
                                    <span className="text-sm font-medium">40%</span>
                                </div>
                                <ProgressBar progress={40} color="green" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Lanjutkan Pelajaran */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Lanjutkan Pelajaran</h2>
                        <Link
                            href="/akademik"
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                            Lihat Semua
                        </Link>
                    </div>
                    <CourseScrollContainer courses={courseData} />
                </div>

                {/* Bidang Studi */}
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold">Bidang Studi</h2>
                        <Link
                            href="/akademik/bidang-studi"
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                            Lihat Semua
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <Card key={item} className="p-6">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 mr-4">
                                        <Image
                                            src={`/bidang-studi-${item}.svg`}
                                            alt={`Bidang Studi ${item}`}
                                            width={60}
                                            height={60}
                                            className="rounded-lg"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold mb-1">
                                            Bidang Studi {item}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            5 Sub Bidang • 30 Materi
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </Container>
        </MainLayout>
    );
}