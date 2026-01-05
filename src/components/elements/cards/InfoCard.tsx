import React from "react";

export default function InfoCard({
  status,
  count,
  active = false,
  handleClick
}: {
  status: string;
  count: number;
  active?: boolean;
  handleClick?: () => void;
}) {
  return (
    <div onClick={handleClick} className={`info-card ${active ? 'active' : ''}`}>
      <span>{status}</span>
      <strong>{count}</strong>
    </div>
  );
}
