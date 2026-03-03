import React from "react";

export default function CardLayout({
  children,
  active,
  handleClick
}: {
  children: React.ReactNode;
  active?: boolean;
  handleClick?: () => void;
}) {
  return (
    <div
      onClick={handleClick}
      className={`card-layout ${active ? "active" : ""} ${handleClick ? "clickable" : ""}`}
    >
      {children}
    </div>
  );
}
