import React from 'react';

interface AktivitasIconProps {
  isActive?: boolean;
  isHovered?: boolean;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const AktivitasIcon: React.FC<AktivitasIconProps> = ({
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
        <path d="M43.5625 23.1679C43.5625 33.3554 36.1667 42.8971 26.0625 45.6888C25.375 45.8763 24.625 45.8763 23.9375 45.6888C13.8333 42.8971 6.4375 33.3554 6.4375 23.1679V14.0221C6.4375 12.3137 7.7292 10.3762 9.33336 9.7304L20.9375 4.98047C23.5417 3.91797 26.4792 3.91797 29.0833 4.98047L40.6875 9.7304C42.2708 10.3762 43.5834 12.3137 43.5834 14.0221L43.5625 23.1679Z" fill={activeColor}/>
        <path d="M19.9258 29.4909H28.2591C31.1341 29.4909 33.4674 27.1576 33.4674 24.2826C33.4674 21.4076 31.1341 19.0742 28.2591 19.0742H16.8008" stroke="white" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19.1979 21.6771L16.5312 19.0104L19.1979 16.3438" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M43.5625 23.1679C43.5625 33.3554 36.1667 42.8971 26.0625 45.6888C25.375 45.8763 24.625 45.8763 23.9375 45.6888C13.8333 42.8971 6.4375 33.3554 6.4375 23.1679V14.0221C6.4375 12.3137 7.7292 10.3762 9.33336 9.7304L20.9375 4.98047C23.5417 3.91797 26.4792 3.91797 29.0833 4.98047L40.6875 9.7304C42.2708 10.3762 43.5834 12.3137 43.5834 14.0221L43.5625 23.1679Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M19.9258 29.4909H28.2591C31.1341 29.4909 33.4674 27.1576 33.4674 24.2826C33.4674 21.4076 31.1341 19.0742 28.2591 19.0742H16.8008" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeMiterlimit="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M19.1979 21.6771L16.5312 19.0104L19.1979 16.3438" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default AktivitasIcon;