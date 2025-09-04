import React from 'react';

interface AgendaIconProps {
  isActive?: boolean;
  isHovered?: boolean;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const AgendaIcon: React.FC<AgendaIconProps> = ({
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
        <path d="M34.897 7.41797V4.16797C34.897 3.3138 34.1886 2.60547 33.3345 2.60547C32.4803 2.60547 31.772 3.3138 31.772 4.16797V7.29297H18.2303V4.16797C18.2303 3.3138 17.522 2.60547 16.6678 2.60547C15.8136 2.60547 15.1053 3.3138 15.1053 4.16797V7.41797C9.4803 7.9388 6.75113 11.293 6.33446 16.2721C6.2928 16.8763 6.7928 17.3763 7.37613 17.3763H42.6261C43.2303 17.3763 43.7303 16.8555 43.6678 16.2721C43.2511 11.293 40.522 7.9388 34.897 7.41797Z" fill={activeColor}/>
        <path d="M41.6667 20.5H8.33333C7.1875 20.5 6.25 21.4375 6.25 22.5833V35.4167C6.25 41.6667 9.375 45.8333 16.6667 45.8333H33.3333C40.625 45.8333 43.75 41.6667 43.75 35.4167V22.5833C43.75 21.4375 42.8125 20.5 41.6667 20.5ZM19.1875 37.9375C18.9792 38.125 18.75 38.2708 18.5 38.375C18.25 38.4792 17.9792 38.5417 17.7083 38.5417C17.4375 38.5417 17.1667 38.4792 16.9167 38.375C16.6667 38.2708 16.4375 38.125 16.2292 37.9375C15.8542 37.5417 15.625 37 15.625 36.4583C15.625 35.9167 15.8542 35.375 16.2292 34.9792C16.4375 34.7917 16.6667 34.6458 16.9167 34.5417C17.4167 34.3333 18 34.3333 18.5 34.5417C18.75 34.6458 18.9792 34.7917 19.1875 34.9792C19.5625 35.375 19.7917 35.9167 19.7917 36.4583C19.7917 37 19.5625 37.5417 19.1875 37.9375ZM19.625 29.9583C19.5208 30.2083 19.375 30.4375 19.1875 30.6458C18.9792 30.8333 18.75 30.9792 18.5 31.0833C18.25 31.1875 17.9792 31.25 17.7083 31.25C17.4375 31.25 17.1667 31.1875 16.9167 31.0833C16.6667 30.9792 16.4375 30.8333 16.2292 30.6458C16.0417 30.4375 15.8958 30.2083 15.7917 29.9583C15.6875 29.7083 15.625 29.4375 15.625 29.1667C15.625 28.8958 15.6875 28.625 15.7917 28.375C15.8958 28.125 16.0417 27.8958 16.2292 27.6875C16.4375 27.5 16.6667 27.3542 16.9167 27.25C17.4167 27.0417 18 27.0417 18.5 27.25C18.75 27.3542 18.9792 27.5 19.1875 27.6875C19.375 27.8958 19.5208 28.125 19.625 28.375C19.7292 28.625 19.7917 28.8958 19.7917 29.1667C19.7917 29.4375 19.7292 29.7083 19.625 29.9583ZM26.4792 30.6458C26.2708 30.8333 26.0417 30.9792 25.7917 31.0833C25.5417 31.1875 25.2708 31.25 25 31.25C24.7292 31.25 24.4583 31.1875 24.2083 31.0833C23.9583 30.9792 23.7292 30.8333 23.5208 30.6458C23.1458 30.25 22.9167 29.7083 22.9167 29.1667C22.9167 28.625 23.1458 28.0833 23.5208 27.6875C23.7292 27.5 23.9583 27.3542 24.2083 27.25C24.7083 27.0208 25.2917 27.0208 25.7917 27.25C26.0417 27.3542 26.2708 27.5 26.4792 27.6875C26.8542 28.0833 27.0833 28.625 27.0833 29.1667C27.0833 29.7083 26.8542 30.25 26.4792 30.6458Z" fill={activeColor}/>
      </svg>
    );
  }
  
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M16.668 4.16797V10.418" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeMiterlimit="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M33.332 4.16797V10.418" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeMiterlimit="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M7.29297 18.9375H42.7096" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeMiterlimit="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M43.75 17.7096V35.418C43.75 41.668 40.625 45.8346 33.3333 45.8346H16.6667C9.375 45.8346 6.25 41.668 6.25 35.418V17.7096C6.25 11.4596 9.375 7.29297 16.6667 7.29297H33.3333C40.625 7.29297 43.75 11.4596 43.75 17.7096Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeMiterlimit="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M24.9912 28.5417H25.0099" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M17.2802 28.5417H17.2989" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M17.2802 34.7917H17.2989" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default AgendaIcon;