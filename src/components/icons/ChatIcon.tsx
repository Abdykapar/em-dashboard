import React from "react";

export default function ChatIcon({ color = "#8C929D" }: { color?: string }) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M17 18.43H13L8.54999 21.39C7.88999 21.83 7 21.36 7 20.56V18.43C4 18.43 2 16.43 2 13.43V7.42993C2 4.42993 4 2.42993 7 2.42993H17C20 2.42993 22 4.42993 22 7.42993V13.43C22 16.43 20 18.43 17 18.43Z'
        stroke={color}
        strokeWidth='1.5'
        stroke-miterlimit='10'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M12.0037 11.36V11.15C12.0037 10.47 12.4238 10.11 12.8438 9.82001C13.2537 9.54001 13.6637 9.18002 13.6637 8.52002C13.6637 7.60002 12.9237 6.85999 12.0037 6.85999C11.0837 6.85999 10.3438 7.60002 10.3438 8.52002'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M11.9955 13.75H12.0045'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
