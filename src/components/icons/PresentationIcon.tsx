import React from "react";

export default function PresentationIcon({
  color = "#303651",
}: {
  color?: string;
}) {
  return (
    <svg
      width={24}
      height={24}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M5.89828 17H18.0883C19.9883 17 20.9883 16 20.9883 14.1V2H2.98828V14.1C2.99828 16 3.99828 17 5.89828 17Z'
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M2 2H22'
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <g opacity={0.4}>
        <path
          d='M8 22L12 20M12 20V17M12 20L16 22'
          stroke={color}
          strokeWidth={1.5}
          strokeMiterlimit={10}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <path
        opacity={0.4}
        d='M7.5 11L10.65 8.37C10.9 8.16 11.23 8.22 11.4 8.5L12.6 10.5C12.77 10.78 13.1 10.83 13.35 10.63L16.5 8'
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
