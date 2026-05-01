import React from "react";

export default function ClockIcon({
  color = "var(--mui-palette-text5-main)",
}: {
  color?: string;
}) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.6654 7.99992C14.6654 11.6799 11.6787 14.6666 7.9987 14.6666C4.3187 14.6666 1.33203 11.6799 1.33203 7.99992C1.33203 4.31992 4.3187 1.33325 7.9987 1.33325C11.6787 1.33325 14.6654 4.31992 14.6654 7.99992Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        opacity={0.4}
        d="M10.4739 10.1199L8.40724 8.88659C8.04724 8.67326 7.75391 8.15992 7.75391 7.73992V5.00659"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
