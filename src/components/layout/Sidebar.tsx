"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

// Deklarasi tambahan untuk properti window
declare global {
    interface Window {
        resizeTimeout: ReturnType<typeof setTimeout> | undefined;
        modalPositionRequestId: number | null;
    }
}

type MenuItem = {
    title: string;
    path: string;
    icon: string;
    submenu?: { title: string; path: string }[];
};

const menuItems: MenuItem[] = [
    {
        title: "Dashboard",
        path: "/",
        icon: "dashboard",
    },
    {
        title: "Akademik",
        path: "/akademik",
        icon: "akademik",
        submenu: [
            { title: "Course Management", path: "/akademik/course-management" },
            {
                title: "Content Management",
                path: "/akademik/content-management",
            },
            { title: "Academic Calendar", path: "/akademik/academic-calendar" },
            { title: "Course Schedule", path: "/akademik/course-schedule" },
        ],
    },
    {
        title: "Kalender",
        path: "/kalender",
        icon: "kalender",
    },
    {
        title: "Pesan",
        path: "/pesan",
        icon: "pesan",
    },
    {
        title: "Ruang Diskusi",
        path: "/ruang-diskusi",
        icon: "diskusi",
    },
];

const adminMenuItems: MenuItem[] = [
    {
        title: "Manajemen Pengguna",
        path: "/admin/manajemen-pengguna",
        icon: "users",
    },
    {
        title: "Log Aktivitas",
        path: "/admin/log-aktivitas",
        icon: "log",
    },
    {
        title: "Pengaturan",
        path: "/admin/pengaturan",
        icon: "settings",
    },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onClose }) => {
    const [collapsed, setCollapsed] = useState(false);
    const [expandedMenu, setExpandedMenu] = React.useState<string | null>(null);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showLanguageMenu, setShowLanguageMenu] = useState(false);
    const pathname = usePathname();
    const userMenuRef = useRef<HTMLDivElement>(null);
    const { logout } = useAuth();

    const toggleSubmenu = (title: string) => {
        setExpandedMenu(expandedMenu === title ? null : title);
    };

    // Fungsi untuk menangani klik pada item menu dengan submenu
    const handleMenuItemClick = (e: React.MouseEvent, item: MenuItem) => {
        if (pathname === item.path) {
            e.preventDefault();
            toggleSubmenu(item.title);
        }
    };

    const toggleCollapse = () => {
        setCollapsed(!collapsed);
    };

    const toggleUserMenu = () => {
        setShowUserMenu((prevState) => !prevState);
        // Reset language menu saat user menu ditoggle untuk mencegah konflik
        if (showLanguageMenu) {
            setShowLanguageMenu(false);
        }
    };

    const toggleLanguageMenu = () => {
        // Toggle status menu bahasa
        setShowLanguageMenu((prevState) => !prevState);
        // Tidak perlu memanggil calculateModalPosition di sini
        // karena MutationObserver akan mendeteksi perubahan DOM
    };

    // Mendeteksi posisi modal agar tidak terpotong layar
    const [modalPosition, setModalPosition] = useState({ top: 0 });

    // Fungsi untuk menghitung posisi modal
    const calculateModalPosition = () => {
        // Gunakan requestAnimationFrame untuk memastikan perhitungan dilakukan pada frame rendering berikutnya
        // Ini mencegah perhitungan berlebihan yang dapat menyebabkan berkedip-kedip
        if (!window.modalPositionRequestId) {
            window.modalPositionRequestId = requestAnimationFrame(() => {
                if (userMenuRef.current) {
                    const rect = userMenuRef.current.getBoundingClientRect();
                    const windowHeight = window.innerHeight;

                    // Dapatkan elemen avatar untuk referensi posisi
                    const avatarElement =
                        document.querySelector(".sidebar-avatar");
                    const avatarRect = avatarElement?.getBoundingClientRect();

                    // Hitung total tinggi modal
                    const totalHeight = rect.height;

                    // Posisi default - pastikan modal selalu berada di dalam viewport
                    let newTop = 0;

                    // Jika modal akan keluar dari batas bawah layar
                    if (rect.top + totalHeight > windowHeight) {
                        // Hitung berapa banyak modal keluar dari viewport
                        const overflowAmount =
                            rect.top + totalHeight - windowHeight;
                        // Geser modal ke atas agar tetap terlihat seluruhnya dengan margin 20px
                        newTop = -overflowAmount - 20;
                    }

                    // Perbarui posisi modal hanya jika posisi berubah
                    // Ini mencegah re-render yang tidak perlu
                    if (modalPosition.top !== newTop) {
                        setModalPosition({ top: newTop });
                    }
                }

                // Reset request ID setelah perhitungan selesai
                window.modalPositionRequestId = null;
            });
        }
    };

    // Gunakan MutationObserver untuk mendeteksi perubahan tinggi modal
    useEffect(() => {
        if (userMenuRef.current && showUserMenu) {
            // Beri sedikit delay untuk memastikan DOM sudah diperbarui
            const timer = setTimeout(() => {
                calculateModalPosition();
            }, 10);

            // Buat MutationObserver untuk memantau perubahan pada modal
            const observer = new MutationObserver((mutations) => {
                // Cek apakah mutasi relevan dengan perubahan tinggi
                const shouldRecalculate = mutations.some((mutation) => {
                    return (
                        mutation.type === "childList" ||
                        (mutation.type === "attributes" &&
                            mutation.attributeName === "style")
                    );
                });

                if (shouldRecalculate) {
                    calculateModalPosition();
                }
            });

            // Mulai mengamati perubahan pada modal
            observer.observe(userMenuRef.current, {
                childList: true,
                subtree: true,
                attributes: true,
                characterData: false,
            });

            return () => {
                clearTimeout(timer);
                observer.disconnect();
            };
        }
    }, [showUserMenu, showLanguageMenu]);

    useEffect(() => {
        // Hanya jalankan perhitungan posisi saat modal pertama kali dibuka
        if (showUserMenu) {
            // Beri sedikit delay untuk memastikan DOM sudah diperbarui
            const timer = setTimeout(() => {
                calculateModalPosition();
            }, 50);

            // Tambahkan event listener untuk resize window
            const handleResize = () => {
                // Gunakan debounce untuk mencegah perhitungan berlebihan
                if (window.resizeTimeout) {
                    clearTimeout(window.resizeTimeout);
                }
                window.resizeTimeout = setTimeout(() => {
                    calculateModalPosition();
                }, 100);
            };

            window.addEventListener("resize", handleResize);

            return () => {
                clearTimeout(timer);
                clearTimeout(window.resizeTimeout);
                window.removeEventListener("resize", handleResize);
            };
        }
    }, [showUserMenu]); // Hanya recalculate saat showUserMenu berubah

    // Close menus when clicking outside
    useEffect(() => {
        // Gunakan variabel untuk mencegah multiple handler
        let isHandlingClick = false;

        function handleClickOutside(event: MouseEvent) {
            // Cegah multiple handler berjalan bersamaan
            if (isHandlingClick) return;
            isHandlingClick = true;

            // Gunakan setTimeout untuk memastikan event handler tidak berjalan terlalu sering
            setTimeout(() => {
                if (
                    userMenuRef.current &&
                    !userMenuRef.current.contains(event.target as Node)
                ) {
                    // Tutup menu secara berurutan untuk mencegah berkedip-kedip
                    if (showLanguageMenu) {
                        setShowLanguageMenu(false);
                    }
                    if (showUserMenu) {
                        setShowUserMenu(false);
                    }
                }
                isHandlingClick = false;
            }, 10);
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showUserMenu, showLanguageMenu]);

    return (
        <aside
            className={`bg-[#E8EEFA] ${
                collapsed ? "w-16" : "w-64"
            } min-h-screen flex flex-col shadow-md transition-all duration-300 ${
                isOpen ? "block" : "hidden md:block"
            }`}
        >
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <div
                    className={`flex items-center ${
                        collapsed ? "justify-center w-full" : ""
                    }`}
                >
                    {!collapsed && (
                        <span className="text-black font-semibold">
                            Portal Smart Class
                        </span>
                    )}
                </div>
                <button
                    onClick={toggleCollapse}
                    className="text-[#5C6378] hover:text-black transition-colors"
                >
                    {collapsed ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    )}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto">
                <div className="p-2">
                    <h3
                        className={`text-xs font-semibold text-[#AEB4BE] uppercase tracking-wider ${
                            collapsed ? "text-center" : "px-3"
                        } py-2`}
                    >
                        {collapsed ? "G" : "GENERAL"}
                    </h3>
                    <nav>
                        <ul>
                            {menuItems.map((item) => (
                                <li key={item.title} className="mb-1">
                                    {item.submenu ? (
                                        <Link href={item.path}>
                                            <div
                                                onClick={(e) =>
                                                    handleMenuItemClick(e, item)
                                                }
                                                className={`flex items-center ${
                                                    collapsed
                                                        ? "justify-center"
                                                        : "px-3"
                                                } py-2 rounded-md cursor-pointer transition-colors
                          ${
                              pathname === item.path
                                  ? "bg-[#0361FE] text-white"
                                  : "text-[#5D5E62] hover:bg-[#3581FE] hover:text-white"
                          }`}
                                            >
                                                <span
                                                    className={`w-5 h-5 ${
                                                        collapsed ? "" : "mr-3"
                                                    }`}
                                                >
                                                    {/* Icon placeholder */}
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        {item.icon ===
                                                            "dashboard" && (
                                                            <>
                                                                <rect
                                                                    x="3"
                                                                    y="3"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                                <rect
                                                                    x="14"
                                                                    y="3"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                                <rect
                                                                    x="14"
                                                                    y="14"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                                <rect
                                                                    x="3"
                                                                    y="14"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "akademik" && (
                                                            <>
                                                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "kalender" && (
                                                            <>
                                                                <rect
                                                                    x="3"
                                                                    y="4"
                                                                    width="18"
                                                                    height="18"
                                                                    rx="2"
                                                                    ry="2"
                                                                />
                                                                <line
                                                                    x1="16"
                                                                    y1="2"
                                                                    x2="16"
                                                                    y2="6"
                                                                />
                                                                <line
                                                                    x1="8"
                                                                    y1="2"
                                                                    x2="8"
                                                                    y2="6"
                                                                />
                                                                <line
                                                                    x1="3"
                                                                    y1="10"
                                                                    x2="21"
                                                                    y2="10"
                                                                />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "pesan" && (
                                                            <>
                                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                                <polyline points="22,6 12,13 2,6" />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "diskusi" && (
                                                            <>
                                                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                                            </>
                                                        )}
                                                    </svg>
                                                </span>
                                                {!collapsed && (
                                                    <>
                                                        <span>
                                                            {item.title}
                                                        </span>
                                                        <svg
                                                            className={`ml-auto w-5 h-5 transform ${
                                                                expandedMenu ===
                                                                item.title
                                                                    ? "rotate-180"
                                                                    : ""
                                                            }`}
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="2"
                                                                d="M19 9l-7 7-7-7"
                                                            />
                                                        </svg>
                                                    </>
                                                )}
                                            </div>
                                        </Link>
                                    ) : (
                                        <Link href={item.path}>
                                            <div
                                                className={`flex items-center ${
                                                    collapsed
                                                        ? "justify-center"
                                                        : "px-3"
                                                } py-2 rounded-md cursor-pointer transition-colors
                        ${
                            pathname === item.path
                                ? "bg-[#0361FE] text-white"
                                : "text-[#5D5E62] hover:bg-[#3581FE] hover:text-white"
                        }`}
                                            >
                                                <span
                                                    className={`w-5 h-5 ${
                                                        collapsed ? "" : "mr-3"
                                                    }`}
                                                >
                                                    {/* Icon placeholder */}
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        {item.icon ===
                                                            "dashboard" && (
                                                            <>
                                                                <rect
                                                                    x="3"
                                                                    y="3"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                                <rect
                                                                    x="14"
                                                                    y="3"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                                <rect
                                                                    x="14"
                                                                    y="14"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                                <rect
                                                                    x="3"
                                                                    y="14"
                                                                    width="7"
                                                                    height="7"
                                                                />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "akademik" && (
                                                            <>
                                                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                                                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "kalender" && (
                                                            <>
                                                                <rect
                                                                    x="3"
                                                                    y="4"
                                                                    width="18"
                                                                    height="18"
                                                                    rx="2"
                                                                    ry="2"
                                                                />
                                                                <line
                                                                    x1="16"
                                                                    y1="2"
                                                                    x2="16"
                                                                    y2="6"
                                                                />
                                                                <line
                                                                    x1="8"
                                                                    y1="2"
                                                                    x2="8"
                                                                    y2="6"
                                                                />
                                                                <line
                                                                    x1="3"
                                                                    y1="10"
                                                                    x2="21"
                                                                    y2="10"
                                                                />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "pesan" && (
                                                            <>
                                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                                <polyline points="22,6 12,13 2,6" />
                                                            </>
                                                        )}
                                                        {item.icon ===
                                                            "diskusi" && (
                                                            <>
                                                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                                            </>
                                                        )}
                                                    </svg>
                                                </span>
                                                {!collapsed && (
                                                    <span>{item.title}</span>
                                                )}
                                            </div>
                                        </Link>
                                    )}
                                    {!collapsed &&
                                        item.submenu &&
                                        expandedMenu === item.title && (
                                            <ul className="mt-1">
                                                {item.submenu.map((subItem) => (
                                                    <li key={subItem.title}>
                                                        <Link
                                                            href={subItem.path}
                                                        >
                                                            <div className="pl-8 pr-3 py-2 rounded-md hover:bg-[#3581FE] hover:text-white cursor-pointer flex items-center text-[#5D5E62]">
                                                                <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                                                                <span>
                                                                    {
                                                                        subItem.title
                                                                    }
                                                                </span>
                                                            </div>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="p-2 mt-4">
                    <h3
                        className={`text-xs font-semibold text-[#AEB4BE] uppercase tracking-wider ${
                            collapsed ? "text-center" : "px-3"
                        } py-2`}
                    >
                        {collapsed ? "A" : "ADMINISTRASI"}
                    </h3>
                    <nav>
                        <ul>
                            {adminMenuItems.map((item) => (
                                <li key={item.title} className="mb-1">
                                    <Link href={item.path}>
                                        <div
                                            className={`flex items-center ${
                                                collapsed
                                                    ? "justify-center"
                                                    : "px-3"
                                            } py-2 rounded-md hover:bg-[#3581FE] hover:text-white cursor-pointer text-[#5D5E62]`}
                                        >
                                            <span
                                                className={`w-5 h-5 ${
                                                    collapsed ? "" : "mr-3"
                                                }`}
                                            >
                                                {/* Icon placeholder */}
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    {item.icon === "users" && (
                                                        <>
                                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                                            <circle
                                                                cx="9"
                                                                cy="7"
                                                                r="4"
                                                            />
                                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                                        </>
                                                    )}
                                                    {item.icon === "log" && (
                                                        <>
                                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                            <polyline points="14 2 14 8 20 8" />
                                                            <line
                                                                x1="16"
                                                                y1="13"
                                                                x2="8"
                                                                y2="13"
                                                            />
                                                            <line
                                                                x1="16"
                                                                y1="17"
                                                                x2="8"
                                                                y2="17"
                                                            />
                                                            <polyline points="10 9 9 9 8 9" />
                                                        </>
                                                    )}
                                                    {item.icon ===
                                                        "settings" && (
                                                        <>
                                                            <circle
                                                                cx="12"
                                                                cy="12"
                                                                r="3"
                                                            />
                                                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                                                        </>
                                                    )}
                                                </svg>
                                            </span>
                                            {!collapsed && (
                                                <span>{item.title}</span>
                                            )}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>

            <div className="p-4 border-t border-gray-200 relative">
                <div className="flex items-center bg-white rounded-lg p-2 shadow-sm">
                    <div
                        className={`w-8 h-8 rounded-full sidebar-avatar ${
                            collapsed ? "mx-auto" : "mr-3"
                        }`}
                    >
                        <Image
                            src="/avatar.png.svg"
                            alt="Admin"
                            width={32}
                            height={32}
                            className="rounded-full"
                        />
                    </div>
                    {!collapsed && (
                        <>
                            <div>
                                <p className="text-sm font-medium text-[#5D5E62]">
                                    Admin Portal
                                </p>
                                <p className="text-xs text-gray-500">
                                    portal@bnpt.com
                                </p>
                            </div>
                            <button
                                className="ml-auto text-black hover:text-gray-600"
                                onClick={toggleUserMenu}
                            >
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
                                        d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                                    />
                                </svg>
                            </button>
                        </>
                    )}
                </div>

                {/* User dropdown menu */}
                {showUserMenu && !collapsed && (
                    <div
                        ref={userMenuRef}
                        style={{ top: `${modalPosition.top}px` }}
                        className="absolute left-full ml-2 w-56 max-w-[224px] bg-white rounded-lg shadow-lg z-10 overflow-hidden"
                    >
                        <div className="p-3 border-b border-gray-200">
                            <div className="flex items-center">
                                <div className="w-10 h-10 mr-2">
                                    <Image
                                        src="/avatar.png.svg"
                                        alt="Admin"
                                        width={40}
                                        height={40}
                                        className="rounded-full"
                                    />
                                </div>
                                <div>
                                    <p className="text-base font-medium text-gray-800">
                                        Admin Portal
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        portal@bnpt.com
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="pt-1 pb-0">
                            <Link href="/profile">
                                <div className="px-3 py-2 hover:bg-gray-100 flex items-center bg-white text-[#1B1C1E]">
                                    <svg
                                        className="w-4 h-4 mr-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                        />
                                    </svg>
                                    <span className="text-sm">Akun</span>
                                </div>
                            </Link>
                            <div
                                className="px-3 py-2 hover:bg-gray-100 flex items-center cursor-pointer bg-white text-[#1B1C1E] border-b border-[#E5EAEE]"
                                onClick={toggleLanguageMenu}
                            >
                                <svg
                                    className="w-4 h-4 mr-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 5h12M9 3v4m1.042 9.256A2.962 2.962 0 0112 13a2.962 2.962 0 011.958.256c.526.26.98.677 1.261 1.256.28.579.363 1.28.223 1.927-.14.648-.51 1.255-1.02 1.68a2.963 2.963 0 01-4.844 0c-.51-.425-.88-1.032-1.02-1.68-.14-.647-.057-1.348.223-1.927.281-.579.735-.996 1.261-1.256z"
                                    />
                                </svg>
                                <span className="text-sm">Bahasa</span>
                                <svg
                                    className={`ml-auto w-4 h-4 transform ${
                                        showLanguageMenu ? "rotate-180" : ""
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </div>
                            {showLanguageMenu && (
                                <div className="mb-0">
                                    <div className="px-3 py-2 hover:bg-gray-100 flex items-center cursor-pointer pl-9 bg-[#F5F7F9] text-[#1B1C1E]">
                                        <div className="w-4 h-4 mr-2 flex items-center justify-center">
                                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        </div>
                                        <span className="text-sm">
                                            Indonesia
                                        </span>
                                    </div>
                                    <div className="px-3 py-2 hover:bg-gray-100 flex items-center cursor-pointer pl-9 bg-[#F5F7F9] text-[#1B1C1E]">
                                        <div className="w-4 h-4 mr-2 flex items-center justify-center">
                                            <Image
                                                src="/globe.svg"
                                                alt="English"
                                                width={12}
                                                height={12}
                                            />
                                        </div>
                                        <span className="text-sm">English</span>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="border-t border-gray-200">
                            <div className="p-2">
                                <div
                                    onClick={logout}
                                    className="px-3 py-2 bg-[#F44B4B] hover:bg-[#EE6352] text-white rounded-md flex items-center cursor-pointer"
                                >
                                    <svg
                                        className="w-4 h-4 mr-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                        />
                                    </svg>
                                    <span className="text-sm">Log out</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
