import React from "react";

export default function JournalIcon({ color = "#8C929D" }: { color?: string }) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M7.26218 2H16.7322C17.3822 2 17.9622 2.02003 18.4822 2.09003C21.2522 2.40003 22.0022 3.70001 22.0022 7.26001V13.58C22.0022 17.14 21.2522 18.44 18.4822 18.75C17.9622 18.82 17.3922 18.84 16.7322 18.84H7.26218C6.61218 18.84 6.03218 18.82 5.51218 18.75C2.74218 18.44 1.99219 17.14 1.99219 13.58V7.26001C1.99219 3.70001 2.74218 2.40003 5.51218 2.09003C6.03218 2.02003 6.61218 2 7.26218 2Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M13.5781 8.32001H17.2581'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M6.74219 14.11H6.76218H17.2722'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M7 22H17'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M7.19763 8.29999H7.20661'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity='0.4'
        d='M10.4945 8.29999H10.5035'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
