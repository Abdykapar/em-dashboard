import React from "react";

export default function EditIcon({ color = "#303651" }: { color?: string }) {
  return (
    <svg
      width={24}
      height={24}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        opacity={0.4}
        d='M11 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V13'
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M16.0379 3.01976L8.15793 10.8998C7.85793 11.1998 7.55793 11.7898 7.49793 12.2198L7.06793 15.2298C6.90793 16.3198 7.67793 17.0798 8.76793 16.9298L11.7779 16.4998C12.1979 16.4398 12.7879 16.1398 13.0979 15.8398L20.9779 7.95976C22.3379 6.59976 22.9779 5.01976 20.9779 3.01976C18.9779 1.01976 17.3979 1.65976 16.0379 3.01976Z'
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        opacity={0.4}
        d='M14.9062 4.1499C15.5763 6.5399 17.4463 8.4099 19.8463 9.0899'
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}
