import React from "react";

export default function ProfileIcon({ color = "#8C929D" }: { color?: string }) {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <g opacity='0.4'>
        <path
          d='M18.5 19.5H14.5'
          stroke={color}
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M16.5 21.5V17.5'
          stroke={color}
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <path
        opacity='0.4'
        d='M12.1625 10.87C12.0625 10.86 11.9425 10.86 11.8325 10.87C9.45254 10.79 7.56254 8.84 7.56254 6.44C7.55254 3.99 9.54254 2 11.9925 2C14.4425 2 16.4325 3.99 16.4325 6.44C16.4325 8.84 14.5325 10.79 12.1625 10.87Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M11.9891 21.8101C10.1691 21.8101 8.35906 21.3501 6.97906 20.4301C4.55906 18.8101 4.55906 16.1701 6.97906 14.5601C9.72906 12.7201 14.2391 12.7201 16.9891 14.5601'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
