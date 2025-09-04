import React, { useState } from 'react';
import { usePathname } from 'next/navigation';

interface SidebarIconProps {
  icon: string;
  title: string;
  path: string;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const SidebarIcon: React.FC<SidebarIconProps> = ({
  icon,
  title,
  path,
  activeColor = '#3363CD',
  hoverColor = '#003CC0',
  defaultColor = '#9CA3AF',
}) => {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);
  
  const isActive = pathname === path;
  
  // Menentukan warna ikon berdasarkan state
  const iconColor = isActive ? activeColor : hovered ? hoverColor : defaultColor;
  
  return (
    <div 
      className="flex flex-col items-center justify-center w-full py-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center justify-center w-[50px] h-[50px]">
        <svg 
          width="50" 
          height="50" 
          viewBox="0 0 50 50" 
          fill={iconColor}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Konten SVG akan diisi secara dinamis oleh komponen turunan */}
        </svg>
      </div>
      <span
        style={{
          fontFamily: "Avenir Next Cyr",
          fontWeight: 450,
          fontSize: "15px",
          lineHeight: "150%",
          textAlign: "center",
          marginTop: "5px",
          color: isActive || hovered ? hoverColor : defaultColor,
        }}
      >
        {title}
      </span>
    </div>
  );
};

export default SidebarIcon;