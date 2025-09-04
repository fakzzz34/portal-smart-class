import React from 'react';

interface UserIconProps {
  isActive?: boolean;
  isHovered?: boolean;
  activeColor?: string;
  hoverColor?: string;
  defaultColor?: string;
}

const UserIcon: React.FC<UserIconProps> = ({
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
        <path d="M36.5221 16.1888C36.3763 16.168 36.2305 16.168 36.0846 16.1888C32.8555 16.0846 30.293 13.4388 30.293 10.1888C30.293 6.8763 32.9805 4.16797 36.3138 4.16797C39.6263 4.16797 42.3346 6.85547 42.3346 10.1888C42.3138 13.4388 39.7513 16.0846 36.5221 16.1888Z" fill={activeColor}/>
        <path d="M43.3112 30.6239C40.9779 32.1864 37.707 32.7697 34.6862 32.3739C35.4779 30.6656 35.8945 28.7697 35.9154 26.7697C35.9154 24.6864 35.457 22.7072 34.582 20.9781C37.6654 20.5614 40.9362 21.1447 43.2904 22.7072C46.582 24.8739 46.582 28.4364 43.3112 30.6239Z" fill={activeColor}/>
        <path d="M13.4167 16.1888C13.5625 16.168 13.7083 16.168 13.8542 16.1888C17.0833 16.0846 19.6458 13.4388 19.6458 10.1888C19.6458 6.85547 16.9583 4.16797 13.625 4.16797C10.3125 4.16797 7.625 6.85547 7.625 10.1888C7.625 13.4388 10.1875 16.0846 13.4167 16.1888Z" fill={activeColor}/>
        <path d="M13.6458 26.7701C13.6458 28.7909 14.0833 30.7076 14.875 32.4368C11.9375 32.7493 8.875 32.1243 6.625 30.6451C3.33333 28.4576 3.33333 24.8951 6.625 22.7076C8.85417 21.2076 12 20.6034 14.9583 20.9368C14.1042 22.6868 13.6458 24.6659 13.6458 26.7701Z" fill={activeColor}/>
        <path d="M25.25 33.0625C25.0833 33.0417 24.8958 33.0417 24.7083 33.0625C20.875 32.9375 17.8125 29.7917 17.8125 25.9167C17.8333 21.9583 21.0208 18.75 25 18.75C28.9583 18.75 32.1667 21.9583 32.1667 25.9167C32.1458 29.7917 29.1042 32.9375 25.25 33.0625Z" fill={activeColor}/>
        <path d="M18.4805 37.375C15.3346 39.4792 15.3346 42.9375 18.4805 45.0208C22.0638 47.4167 27.9388 47.4167 31.5221 45.0208C34.668 42.9167 34.668 39.4583 31.5221 37.375C27.9596 34.9792 22.0846 34.9792 18.4805 37.375Z" fill={activeColor}/>
      </svg>
    );
  }
  
  return (
    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M37.5 14.918C37.375 14.8971 37.2292 14.8971 37.1042 14.918C34.2292 14.8138 31.9375 12.4596 31.9375 9.54297C31.9375 6.56381 34.3333 4.16797 37.3125 4.16797C40.2917 4.16797 42.6875 6.58464 42.6875 9.54297C42.6667 12.4596 40.375 14.8138 37.5 14.918Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M35.3555 30.085C38.2096 30.5641 41.3555 30.0641 43.5638 28.585C46.5013 26.6266 46.5013 23.4183 43.5638 21.46C41.3346 19.9808 38.1471 19.4808 35.293 19.9808" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M12.4375 14.918C12.5625 14.8971 12.7083 14.8971 12.8333 14.918C15.7083 14.8138 18 12.4596 18 9.54297C18 6.56381 15.6042 4.16797 12.625 4.16797C9.64584 4.16797 7.25 6.58464 7.25 9.54297C7.27083 12.4596 9.5625 14.8138 12.4375 14.918Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M14.5833 30.085C11.7292 30.5641 8.58333 30.0641 6.375 28.585C3.4375 26.6266 3.4375 23.4183 6.375 21.46C8.60417 19.9808 11.7917 19.4808 14.6458 19.9808" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M25 30.4805C24.875 30.4596 24.7292 30.4596 24.6042 30.4805C21.7292 30.3763 19.4375 28.0221 19.4375 25.1055C19.4375 22.1263 21.8333 19.7305 24.8125 19.7305C27.7917 19.7305 30.1875 22.1471 30.1875 25.1055C30.1667 28.0221 27.875 30.3971 25 30.4805Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M18.9375 37.043C16 39.0013 16 42.2096 18.9375 44.168C22.2708 46.3971 27.7292 46.3971 31.0625 44.168C34 42.2096 34 39.0013 31.0625 37.043C27.75 34.8346 22.2708 34.8346 18.9375 37.043Z" 
        stroke={iconColor} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default UserIcon;