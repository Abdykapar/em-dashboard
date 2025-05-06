import React from "react";

export default function CardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className='card-layout'>{children}</div>;
}
