"use client";

import React from "react";

interface ContainerProps {
    children: React.ReactNode;
    className?: string;
    rounded?: number; // Radius container dalam piksel
}

const Container: React.FC<ContainerProps> = ({
    children,
    className = "",
    rounded = 16, // Default radius 16px
}) => {
    return (
        <div
            className={`bg-[#FBFCFE] border-2 border-[#FFFFFF] ${className}`}
            style={{ borderRadius: `${rounded}px` }}
        >
            {children}
        </div>
    );
};

export default Container;
