'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface BidangStudiCardProps {
  id: number;
  title: string;
  image: string;
  subBidang: number;
  materi: number;
  quiz: number;
  href?: string;
}

const BidangStudiCard: React.FC<BidangStudiCardProps> = ({
  id,
  title,
  image,
  subBidang,
  materi,
  quiz,
  href = `/akademik/bidang-studi/${id}`
}) => {
  return (
    <Link href={href}>
      <div className="bg-[#F5F7F9] border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition-all duration-300">
        <div className="relative h-40 w-full overflow-hidden">
          <Image 
            src={image} 
            alt={title} 
            fill 
            className="object-cover rounded-t-lg" 
          />
        </div>
        <div className="p-4">
          <h3 className="text-[#5D5E62] text-base font-bold mb-2">{title}</h3>
          <div className="flex flex-col space-y-2">
            <div className="flex items-center">
              <div className="w-4 h-4 text-[#5C6378] mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 6.75A.75.75 0 014.75 6h14.5a.75.75 0 010 1.5H4.75A.75.75 0 014 6.75zm0 5.5a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H4.75a.75.75 0 01-.75-.75zm0 5.5a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H4.75a.75.75 0 01-.75-.75z" />
                </svg>
              </div>
              <span className="text-[#5D5E62] text-sm">{subBidang} Sub Bidang</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 text-[#5C6378] mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z" />
                </svg>
              </div>
              <span className="text-[#5D5E62] text-sm">{materi} Materi</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 text-[#5C6378] mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.5 6a3 3 0 00-3-3H6a3 3 0 00-3 3v7.5a3 3 0 003 3v-6A4.5 4.5 0 0110.5 6h6z" />
                  <path d="M18 7.5a3 3 0 013 3V18a3 3 0 01-3 3h-7.5a3 3 0 01-3-3v-7.5a3 3 0 013-3H18z" />
                </svg>
              </div>
              <span className="text-[#5D5E62] text-sm">{quiz} Quiz</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BidangStudiCard;