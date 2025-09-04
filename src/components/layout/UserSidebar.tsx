"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    BerandaIcon,
    AgendaIcon,
    AktivitasIcon,
    AsetIcon,
    RekamanIcon,
    UserIcon,
    PengaturanIcon,
} from "@/components/icons/sidebar";

type MenuItem = {
    title: string;
    path: string;
    icon: string;
};

const menuItems: MenuItem[] = [
    {
        title: "Beranda",
        path: "/",
        icon: "beranda",
    },
    {
        title: "Agenda",
        path: "/agenda",
        icon: "agenda",
    },
    {
        title: "Aset",
        path: "/aset",
        icon: "aset",
    },
    {
        title: "Pengguna",
        path: "/pengguna",
        icon: "user",
    },
    {
        title: "Rekaman",
        path: "/rekaman",
        icon: "rekaman",
    },
    {
        title: "Aktivitas",
        path: "/aktivitas",
        icon: "aktivitas",
    },
];

interface UserSidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

const UserSidebar: React.FC<UserSidebarProps> = ({
    isOpen = true,
    onClose,
}) => {
    const pathname = usePathname();
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    const isActive = (path: string) => {
        return pathname === path;
    };

    return (
        <div
            className="fixed left-0 top-0 h-screen"
            style={{
                width: "140px",
                padding: "20px",
                gap: "10px",
                background: "var(--Color-Netral-Gray-10, #F5F7F9)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
            }}
        >
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
                <Image
                    src="/icons/user/sidebar/logo_user.svg"
                    alt="Portal Smart Class"
                    width={80}
                    height={80}
                    className="mb-2"
                />
                <div className="flex flex-col items-center">
                    <span
                        style={{
                            fontFamily: "Avenir Next Cyr",
                            fontWeight: 400,
                            fontSize: "15px",
                            lineHeight: "120%",
                            textAlign: "center",
                            verticalAlign: "middle",
                            color: "#1B1C1E",
                        }}
                    >
                        Portal
                    </span>
                    <span
                        style={{
                            fontFamily: "Avenir Next Cyr",
                            fontWeight: 750,
                            fontSize: "15px",
                            lineHeight: "120%",
                            textAlign: "center",
                            verticalAlign: "middle",
                            color: "#1B1C1E",
                        }}
                    >
                        Smart Class
                    </span>
                </div>
            </div>

            {/* Menus */}
            <div className="flex-1 flex flex-col space-y-6">
                {menuItems.map((item) => {
                    const active = isActive(item.path);
                    const hovered = hoveredItem === item.title;

                    return (
                        <Link
                            key={item.title}
                            href={item.path}
                            className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 ${
                                active ? "bg-white shadow-md" : ""
                            }`}
                            style={{
                                width: "100%",
                                height: "100px",
                                borderRadius: "8px",
                                gap: "5px",
                                ...(active && {
                                    background:
                                        "var(--Color-BG-BG-White, #FFFFFF)",
                                    boxShadow: "0px 0px 6px 0px #00000026",
                                }),
                            }}
                            onMouseEnter={() => setHoveredItem(item.title)}
                            onMouseLeave={() => setHoveredItem(null)}
                        >
                            <div
                                className="flex items-center justify-center mb-2"
                                style={{
                                    width: "50px",
                                    height: "50px",
                                }}
                            >
                                {item.icon === "beranda" && (
                                    <BerandaIcon
                                        isActive={active}
                                        isHovered={hovered && !active}
                                        activeColor="#3363CD"
                                        hoverColor="#003CC0"
                                        defaultColor="#AEB4BE"
                                    />
                                )}
                                {item.icon === "agenda" && (
                                    <AgendaIcon
                                        isActive={active}
                                        isHovered={hovered && !active}
                                        activeColor="#3363CD"
                                        hoverColor="#003CC0"
                                        defaultColor="#AEB4BE"
                                    />
                                )}
                                {item.icon === "aset" && (
                                    <AsetIcon
                                        isActive={active}
                                        isHovered={hovered && !active}
                                        activeColor="#3363CD"
                                        hoverColor="#003CC0"
                                        defaultColor="#AEB4BE"
                                    />
                                )}
                                {item.icon === "user" && (
                                    <UserIcon
                                        isActive={active}
                                        isHovered={hovered && !active}
                                        activeColor="#3363CD"
                                        hoverColor="#003CC0"
                                        defaultColor="#AEB4BE"
                                    />
                                )}
                                {item.icon === "rekaman" && (
                                    <RekamanIcon
                                        isActive={active}
                                        isHovered={hovered && !active}
                                        activeColor="#3363CD"
                                        hoverColor="#003CC0"
                                        defaultColor="#AEB4BE"
                                    />
                                )}
                                {item.icon === "aktivitas" && (
                                    <AktivitasIcon
                                        isActive={active}
                                        isHovered={hovered && !active}
                                        activeColor="#3363CD"
                                        hoverColor="#003CC0"
                                        defaultColor="#AEB4BE"
                                    />
                                )}
                            </div>
                            <span
                                style={{
                                    fontFamily: "Avenir Next Cyr",
                                    fontWeight: 450,
                                    fontSize: "15px",
                                    lineHeight: "150%",
                                    textAlign: "center",
                                    marginTop: "5px",
                                    color:
                                        active || hovered
                                            ? "var(--Color-Main-Secondary-Hover, #003CC0)"
                                            : "var(--Color-Text-Contrast-25, #AEB4BE)",
                                }}
                            >
                                {item.title}
                            </span>
                        </Link>
                    );
                })}
            </div>

            {/* Settings */}
            <div className="mt-auto">
                <Link
                    href="/pengaturan"
                    className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 ${
                        isActive("/pengaturan") ? "bg-white shadow-md" : ""
                    }`}
                    style={{
                        width: "100%",
                        height: "100px",
                        borderRadius: "8px",
                        gap: "5px",
                        ...(isActive("/pengaturan") && {
                            background: "var(--Color-BG-BG-White, #FFFFFF)",
                            boxShadow: "0px 0px 6px 0px #00000026",
                        }),
                    }}
                    onMouseEnter={() => setHoveredItem("settings")}
                    onMouseLeave={() => setHoveredItem(null)}
                >
                    <div
                        className="flex items-center justify-center mb-2"
                        style={{
                            width: "50px",
                            height: "50px",
                        }}
                    >
                        <PengaturanIcon
                            isActive={isActive("/pengaturan")}
                            isHovered={
                                hoveredItem === "settings" &&
                                !isActive("/pengaturan")
                            }
                            activeColor="#3363CD"
                            hoverColor="#003CC0"
                            defaultColor="#AEB4BE"
                        />
                    </div>
                    <span
                        style={{
                            fontFamily: "Avenir Next Cyr",
                            fontWeight: 450,
                            fontSize: "15px",
                            lineHeight: "150%",
                            textAlign: "center",
                            marginTop: "5px",
                            color:
                                isActive("/pengaturan") ||
                                hoveredItem === "settings"
                                    ? "var(--Color-Main-Secondary-Hover, #003CC0)"
                                    : "var(--Color-Text-Contrast-25, #AEB4BE)",
                        }}
                    >
                        Pengaturan
                    </span>
                </Link>
            </div>
        </div>
    );
};

export default UserSidebar;
