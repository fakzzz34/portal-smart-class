"use client";

import React, { useState } from "react";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";

interface HeaderProps {
    title?: string;
    onMenuToggle?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuToggle }) => {
    const pathname = usePathname();
    const isDashboard = pathname === "/";
    return (
        <header className="flex flex-col sticky top-0 z-10">
            <div className="h-16 flex items-center px-4">
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center">
                        <button
                            onClick={onMenuToggle}
                            className="mr-4 md:hidden"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                        <h1 className="text-xl font-semibold text-[#000000]">
                            {title}
                        </h1>
                    </div>

                <div className="flex items-center space-x-4">
                    {isDashboard && (
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Cari nama mentor"
                                className="bg-[#FFFFFF] rounded-md py-3 pr-10 pl-4 w-[350px] h-[40px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-200 placeholder:text-[#5C6378]"
                            />
                            <div className="absolute right-3 top-2.5 text-gray-400">
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                    />
                                </svg>
                            </div>
                        </div>
                    )}

                    <button className="relative p-1">
                        <svg
                            className="w-6 h-6 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                            />
                        </svg>
                        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                            3
                        </span>
                    </button>
                    
                    {/* Gunakan Admin Portal di Sidebar untuk fungsi sign out */}
                </div>
            </div>
            </div>
            <div className="px-4 py-2">
                <Breadcrumb className="text-sm" />
            </div>
        </header>
    );
};

export default Header;