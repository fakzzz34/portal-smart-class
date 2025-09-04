import React from 'react';

interface RekamanIconProps {
  isActive?: boolean;
  isHovered?: boolean;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const RekamanIcon: React.FC<RekamanIconProps> = ({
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
        <path d="M33.7305 4.16797H16.2721C8.6888 4.16797 4.16797 8.6888 4.16797 16.2721V33.7096C4.16797 41.3138 8.6888 45.8346 16.2721 45.8346H33.7096C41.293 45.8346 45.8138 41.3138 45.8138 33.7305V16.2721C45.8346 8.6888 41.3138 4.16797 33.7305 4.16797ZM30.543 28.6055L27.8763 30.1471L25.2096 31.6888C21.7721 33.668 18.9596 32.043 18.9596 28.0846V25.0013V21.918C18.9596 17.9388 21.7721 16.3346 25.2096 18.3138L27.8763 19.8555L30.543 21.3971C33.9805 23.3763 33.9805 26.6263 30.543 28.6055Z" fill={activeColor}/>
      </svg>
    );
  }
  
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M18.7513 45.8346H31.2513C41.668 45.8346 45.8346 41.668 45.8346 31.2513V18.7513C45.8346 8.33464 41.668 4.16797 31.2513 4.16797H18.7513C8.33464 4.16797 4.16797 8.33464 4.16797 18.7513V31.2513C4.16797 41.668 8.33464 45.8346 18.7513 45.8346Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M18.957 24.9996V21.9163C18.957 17.9371 21.7695 16.3329 25.207 18.3121L27.8737 19.8538L30.5404 21.3954C33.9779 23.3746 33.9779 26.6246 30.5404 28.6038L27.8737 30.1454L25.207 31.6871C21.7695 33.6663 18.957 32.0413 18.957 28.0829V24.9996Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeMiterlimit="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default RekamanIcon;