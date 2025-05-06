import React from "react";

export default function SyncIcon({ color = "#8C929D" }: { color?: string }) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M6.36875 9.50993C2.28875 9.79993 2.29875 15.7099 6.36875 15.9999H16.0288C17.1988 16.0099 18.3288 15.5699 19.1988 14.7799C22.0588 12.2799 20.5288 7.27991 16.7588 6.79991C15.4088 -1.34009 3.61876 1.74993 6.40876 9.50993'
        stroke={color}
        strokeWidth='1.5'
        stroke-miterlimit='10'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M12 16V19'
        stroke={color}
        strokeWidth='1.5'
        stroke-miterlimit='10'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M12 23C13.1046 23 14 22.1046 14 21C14 19.8954 13.1046 19 12 19C10.8954 19 10 19.8954 10 21C10 22.1046 10.8954 23 12 23Z'
        stroke={color}
        strokeWidth='1.5'
        stroke-miterlimit='10'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M18 21H14'
        stroke={color}
        strokeWidth='1.5'
        stroke-miterlimit='10'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M10 21H6'
        stroke={color}
        strokeWidth='1.5'
        stroke-miterlimit='10'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
