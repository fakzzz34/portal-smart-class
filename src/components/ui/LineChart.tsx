"use client";

import React, { useState } from "react";

interface LineChartProps {
    data: number[];
    labels: string[];
    height?: number;
    title?: string;
    className?: string;
    unit?: string;
}

const LineChart: React.FC<LineChartProps> = ({
    data,
    labels,
    height = 200,
    title,
    className = "",
    unit = "Jam",
}) => {
    const [hoveredPoint, setHoveredPoint] = useState<{
        index: number;
        value: number;
    } | null>(null);

    // Find max value for scaling
    const maxValue = Math.max(...data) * 1.1; // Add 10% padding

    // Calculate control points for smooth curve
    const createSmoothPath = () => {
        if (data.length < 2) return "";

        const points = data.map((value, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - (value / maxValue) * 100;
            return { x, y };
        });

        let path = `M ${points[0].x},${points[0].y}`;

        for (let i = 0; i < points.length - 1; i++) {
            const current = points[i];
            const next = points[i + 1];

            // Calculate control points for smooth curve
            const controlX1 = current.x + (next.x - current.x) / 3;
            const controlY1 = current.y;
            const controlX2 = current.x + (2 * (next.x - current.x)) / 3;
            const controlY2 = next.y;

            // Add cubic bezier curve command
            path += ` C ${controlX1},${controlY1} ${controlX2},${controlY2} ${next.x},${next.y}`;
        }

        return path;
    };

    return (
        <div className={`bg-white rounded-lg shadow-sm p-4 ${className}`}>
            {title && <h3 className="text-lg font-medium mb-4">{title}</h3>}

            <div style={{ height: `${height}px` }} className="relative">
                <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                >
                    {/* Grid lines */}
                    <line
                        x1="0"
                        y1="0"
                        x2="100"
                        y2="0"
                        stroke="#f0f0f0"
                        strokeWidth="0.5"
                    />
                    <line
                        x1="0"
                        y1="25"
                        x2="100"
                        y2="25"
                        stroke="#f0f0f0"
                        strokeWidth="0.5"
                    />
                    <line
                        x1="0"
                        y1="50"
                        x2="100"
                        y2="50"
                        stroke="#f0f0f0"
                        strokeWidth="0.5"
                    />
                    <line
                        x1="0"
                        y1="75"
                        x2="100"
                        y2="75"
                        stroke="#f0f0f0"
                        strokeWidth="0.5"
                    />
                    <line
                        x1="0"
                        y1="100"
                        x2="100"
                        y2="100"
                        stroke="#f0f0f0"
                        strokeWidth="0.5"
                    />

                    {/* Smooth curved line chart */}
                    <path
                        d={createSmoothPath()}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                    />

                    {/* Data points */}
                    {data.map((value, index) => {
                        const x = (index / (data.length - 1)) * 100;
                        const y = 100 - (value / maxValue) * 100;
                        return (
                            <circle
                                key={index}
                                cx={x}
                                cy={y}
                                r="1.5"
                                fill="#3b82f6"
                                onMouseEnter={() =>
                                    setHoveredPoint({ index, value })
                                }
                                onMouseLeave={() => setHoveredPoint(null)}
                                style={{ cursor: "pointer" }}
                            />
                        );
                    })}

                    {/* Highlight max point or hovered point */}
                    {data.map((value, index) => {
                        if (
                            (hoveredPoint && hoveredPoint.index === index) ||
                            (!hoveredPoint && value === Math.max(...data))
                        ) {
                            const x = (index / (data.length - 1)) * 100;
                            const y = 100 - (value / maxValue) * 100;
                            return (
                                <g key={`highlight-${index}`}>
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r="3"
                                        fill="#3b82f6"
                                    />
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r="1.5"
                                        fill="white"
                                    />
                                    {hoveredPoint &&
                                        hoveredPoint.index === index && (
                                            <>
                                                <rect
                                                    x={x - 20}
                                                    y={y - 30}
                                                    width="40"
                                                    height="20"
                                                    rx="4"
                                                    fill="#3b82f6"
                                                />
                                                <text
                                                    x={x}
                                                    y={y - 16}
                                                    textAnchor="middle"
                                                    fill="white"
                                                    fontSize="8"
                                                >
                                                    {value.toLocaleString(
                                                        "id-ID",
                                                        {
                                                            minimumFractionDigits: 1,
                                                            maximumFractionDigits: 1,
                                                        }
                                                    )}{" "}
                                                    {unit}
                                                </text>
                                            </>
                                        )}
                                </g>
                            );
                        }
                        return null;
                    })}
                </svg>

                {/* X-axis labels */}
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                    {labels.map((label, index) => (
                        <div key={index}>{label}</div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LineChart;
