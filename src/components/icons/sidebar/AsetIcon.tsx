import React from 'react';

interface AsetIconProps {
  isActive?: boolean;
  isHovered?: boolean;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const AsetIcon: React.FC<AsetIconProps> = ({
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
        <path d="M42.1051 16.2917L26.0634 25.5833C25.4176 25.9583 24.6051 25.9583 23.9384 25.5833L7.89677 16.2917C6.75094 15.625 6.45927 14.0625 7.33427 13.0833C7.93844 12.3958 8.62594 11.8333 9.3551 11.4375L20.6468 5.1875C23.0634 3.83333 26.9801 3.83333 29.3968 5.1875L40.6884 11.4375C41.4176 11.8333 42.1051 12.4167 42.7093 13.0833C43.5426 14.0625 43.2509 15.625 42.1051 16.2917Z" fill={activeColor}/>
        <path d="M23.8112 29.4577V43.666C23.8112 45.2493 22.207 46.291 20.7904 45.6035C16.4987 43.4993 9.26953 39.5618 9.26953 39.5618C6.72786 38.1243 4.64453 34.4993 4.64453 31.5202V20.7702C4.64453 19.1243 6.3737 18.0827 7.79036 18.8952L22.7695 27.5827C23.3945 27.9785 23.8112 28.6868 23.8112 29.4577Z" fill={activeColor}/>
        <path d="M26.1875 29.4577V43.666C26.1875 45.2493 27.7917 46.291 29.2083 45.6035C33.5 43.4993 40.7292 39.5618 40.7292 39.5618C43.2708 38.1243 45.3542 34.4993 45.3542 31.5202V20.7702C45.3542 19.1243 43.625 18.0827 42.2083 18.8952L27.2292 27.5827C26.6042 27.9785 26.1875 28.6868 26.1875 29.4577Z" fill={activeColor}/>
      </svg>
    );
  }
  
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M6.60547 15.5L25.0013 26.1458L43.2721 15.5625" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M25 45.0208V26.125" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M20.6888 5.16668L9.5638 11.3333C7.04297 12.7292 4.98047 16.2292 4.98047 19.1042V30.875C4.98047 33.75 7.04297 37.25 9.5638 38.6458L20.6888 44.8333C23.0638 46.1458 26.9596 46.1458 29.3346 44.8333L40.4596 38.6458C42.9805 37.25 45.043 33.75 45.043 30.875V19.1042C45.043 16.2292 42.9805 12.7292 40.4596 11.3333L29.3346 5.14585C26.9388 3.83335 23.0638 3.83335 20.6888 5.16668Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default AsetIcon;