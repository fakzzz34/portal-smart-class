"use client";

import React, { ReactNode } from "react";
import Image from "next/image";

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle: string;
}

export default function AuthLayout({
    children,
    title,
    subtitle,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative">
            {/* Background Image with Gradient Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div 
                    className="absolute inset-0" 
                    style={{
                        background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 100%)",
                        zIndex: 1
                    }}
                />
                <div 
                    className="absolute inset-0" 
                    style={{
                        background: "linear-gradient(0deg, rgba(156, 209, 239, 0.3), rgba(156, 209, 239, 0.3))",
                        zIndex: 2
                    }}
                />
                <Image
                    src="/bg_sign_in.png"
                    alt="Background"
                    width={1920}
                    height={1080}
                    className="w-full h-full object-cover"
                    style={{
                        opacity: 1,
                    }}
                    priority
                />
            </div>

            {/* Copyright text with specified formatting */}
            <div className="absolute z-10 bottom-4 left-0 right-0 mx-auto text-center">
                <span style={{
                    fontFamily: 'Avenir Next Cyr',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: '100%',
                    letterSpacing: '0px',
                    textAlign: 'center',
                    display: 'inline-block'
                }}>
                    ©2023 Portal Smart Class · BNPT
                </span>
            </div>

            {/* Content with z-index to appear above the background */}
            <div className="relative z-10 w-full max-w-[500px] px-4 sm:px-0">
                <div
                    className="w-full h-auto min-h-[500px] md:h-[656px] rounded-[20px] md:rounded-[40px] overflow-hidden shadow-xl"
                    style={{
                        background:
                            "radial-gradient(121.51% 83.91% at 50% 67.22%, #FFFFFF 66.75%, #95BCFF 100%)",
                        padding: "20px 20px 20px 20px",
                        position: "relative",
                    }}
                >
                    <div className="flex flex-col items-center gap-3 md:gap-6 h-full">
                        {/* Logo */}
                        <div>
                            <Image
                                src="/logo.svg"
                                alt="Portal Smart Class"
                                width={50}
                                height={50}
                                className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]"
                            />
                        </div>

                        {/* Header */}
                        <div className="text-center">
                            <h1 className="text-lg md:text-xl font-semibold text-gray-900">
                                Portal Smart Class
                            </h1>
                            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mt-1 md:mt-2">
                                {title}
                            </h2>

                            {/* Subtitle */}
                            <p className="mt-1 md:mt-2 text-xs md:text-sm text-gray-600">
                                {subtitle}
                            </p>
                        </div>

                        {/* Main Content */}
                        <div className="w-full flex-grow">{children}</div>

                        {/* Footer inside container removed as it will be placed outside */}
                        <div className="text-center text-xs text-gray-600 mt-auto"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
