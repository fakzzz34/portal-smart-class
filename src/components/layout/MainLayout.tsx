"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface MainLayoutProps {
    children: React.ReactNode;
    title?: string;
}

const MainLayout: React.FC<MainLayoutProps> = ({
    children,
    title = "Dashboard",
}) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="flex h-screen bg-[#E8EEFA]">
            <div className={`${sidebarOpen ? "block" : "hidden"} md:block`}>
                <Sidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />
            </div>

            <div className="flex-1 flex flex-col overflow-hidden bg-[#E8EEFA]">
                <Header title={title} onMenuToggle={toggleSidebar} />

                <main className="flex-1 overflow-y-auto p-4">{children}</main>
            </div>
        </div>
    );
};

export default MainLayout;
