import React from 'react';
import SidebarIcon from './SidebarIcon';

interface BerandaIconProps {
  isActive?: boolean;
  isHovered?: boolean;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const BerandaIcon: React.FC<BerandaIconProps> = ({
  isActive = false,
  isHovered = false,
  activeColor = '#3363CD',
  hoverColor = '#003CC0',
  defaultColor = '#AEB4BE',
}) => {
  // Menentukan warna ikon berdasarkan state
  const iconColor = isHovered ? hoverColor : defaultColor;
  
  // Jika active, gunakan SVG active dengan fill, jika tidak gunakan SVG default dengan stroke
  if (isActive) {
    return (
      <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.7904 22.7096V8.54297C44.7904 5.41797 43.457 4.16797 40.1445 4.16797H31.7279C28.4154 4.16797 27.082 5.41797 27.082 8.54297V22.7096C27.082 25.8346 28.4154 27.0846 31.7279 27.0846H40.1445C43.457 27.0846 44.7904 25.8346 44.7904 22.7096Z" fill={activeColor}/>
        <path d="M22.9154 27.293V41.4596C22.9154 44.5846 21.582 45.8346 18.2695 45.8346H9.85286C6.54036 45.8346 5.20703 44.5846 5.20703 41.4596V27.293C5.20703 24.168 6.54036 22.918 9.85286 22.918H18.2695C21.582 22.918 22.9154 24.168 22.9154 27.293Z" fill={activeColor}/>
        <path d="M44.7904 41.4583V35.625C44.7904 32.5 43.457 31.25 40.1445 31.25H31.7279C28.4154 31.25 27.082 32.5 27.082 35.625V41.4583C27.082 44.5833 28.4154 45.8333 31.7279 45.8333H40.1445C43.457 45.8333 44.7904 44.5833 44.7904 41.4583Z" fill={activeColor}/>
        <path d="M22.9154 14.3763V8.54297C22.9154 5.41797 21.582 4.16797 18.2695 4.16797H9.85286C6.54036 4.16797 5.20703 5.41797 5.20703 8.54297V14.3763C5.20703 17.5013 6.54036 18.7513 9.85286 18.7513H18.2695C21.582 18.7513 22.9154 17.5013 22.9154 14.3763Z" fill={activeColor}/>
      </svg>
    );
  }
  
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M45.8333 22.7096V8.54297C45.8333 5.41797 44.5 4.16797 41.1875 4.16797H32.7708C29.4583 4.16797 28.125 5.41797 28.125 8.54297V22.7096C28.125 25.8346 29.4583 27.0846 32.7708 27.0846H41.1875C44.5 27.0846 45.8333 25.8346 45.8333 22.7096Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M45.8333 41.457V37.707C45.8333 34.582 44.5 33.332 41.1875 33.332H32.7708C29.4583 33.332 28.125 34.582 28.125 37.707V41.457C28.125 44.582 29.4583 45.832 32.7708 45.832H41.1875C44.5 45.832 45.8333 44.582 45.8333 41.457Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M21.8763 27.293V41.4596C21.8763 44.5846 20.543 45.8346 17.2305 45.8346H8.8138C5.5013 45.8346 4.16797 44.5846 4.16797 41.4596V27.293C4.16797 24.168 5.5013 22.918 8.8138 22.918H17.2305C20.543 22.918 21.8763 24.168 21.8763 27.293Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M21.8763 8.54297V12.293C21.8763 15.418 20.543 16.668 17.2305 16.668H8.8138C5.5013 16.668 4.16797 15.418 4.16797 12.293V8.54297C4.16797 5.41797 5.5013 4.16797 8.8138 4.16797H17.2305C20.543 4.16797 21.8763 5.41797 21.8763 8.54297Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default BerandaIcon;