import React from "react";

export default function FrameIcon({
  width = "40px",
  height = "40px",
}: {
  width?: string;
  height?: string;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 40 40'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M27.3995 14.834C33.3995 15.3507 35.8495 18.434 35.8495 25.184V25.4007C35.8495 32.8507 32.8661 35.834 25.4161 35.834H14.5661C7.11615 35.834 4.13281 32.8507 4.13281 25.4007V25.184C4.13281 18.484 6.54948 15.4007 12.4495 14.8507'
        stroke='#2664EB'
        strokeWidth={2.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <g opacity={0.4}>
        <path
          d='M20 3.33398V24.8007'
          stroke='#2664EB'
          strokeWidth={2.5}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M25.5807 21.084L19.9974 26.6673L14.4141 21.084'
          stroke='#2664EB'
          strokeWidth={2.5}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
    </svg>
  );
}
