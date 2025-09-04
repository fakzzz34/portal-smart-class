"use client";

import React from "react";

interface TimerProps {
    hours: number;
    minutes: number;
    subtitle?: string;
}

const Timer: React.FC<TimerProps> = ({ hours, minutes, subtitle }) => {
    const colorClasses = {
        red: "text-red-500",
        yellow: "text-yellow-500",
    };

    // Format numbers to always have two digits
    const formatNumber = (num: number) => {
        return num.toString().padStart(2, "0");
    };

    return (
        <div className="flex flex-col items-center">
            <div className="flex items-center justify-center space-x-2">
                <div className="flex flex-col items-center">
                    <div className="text-4xl font-bold text-[#1B1C1E]">
                        {formatNumber(hours)}
                    </div>
                    <div className="text-xs text-gray-500">Jam</div>
                </div>

                <div className="text-4xl font-bold text-[#1B1C1E]">:</div>

                <div className="flex flex-col items-center">
                    <div className="text-4xl font-bold text-[#1B1C1E]">
                        {formatNumber(minutes)}
                    </div>
                    <div className="text-xs text-gray-500">Menit</div>
                </div>
            </div>

            {subtitle && (
                <div className="mt-4 text-sm text-gray-600">{subtitle}</div>
            )}
        </div>
    );
};

export default Timer;
