import React from "react";

export default function TwotoneLayer(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M13.0134 2.92031L18.9134 5.54031C20.6134 6.29031 20.6134 7.53031 18.9134 8.28031L13.0134 10.9003C12.3434 11.2003 11.2434 11.2003 10.5734 10.9003L4.67344 8.28031C2.97344 7.53031 2.97344 6.29031 4.67344 5.54031L10.5734 2.92031C11.2434 2.62031 12.3434 2.62031 13.0134 2.92031Z"
        stroke="#8C929D"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        opacity={0.4}
        d="M3 11C3 11.84 3.63 12.81 4.4 13.15L11.19 16.17C11.71 16.4 12.3 16.4 12.81 16.17L19.6 13.15C20.37 12.81 21 11.84 21 11"
        stroke="#8C929D"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        opacity={0.4}
        d="M3 16C3 16.93 3.55 17.77 4.4 18.15L11.19 21.17C11.71 21.4 12.3 21.4 12.81 21.17L19.6 18.15C20.45 17.77 21 16.93 21 16"
        stroke="#8C929D"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
