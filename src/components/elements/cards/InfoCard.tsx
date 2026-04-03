import React from "react";

export default function InfoCard({
  status,
  count,
  active = false,
  info = false,
  handleClick,
}: {
  status: string;
  count: number;
  active?: boolean;
  info?: boolean;
  handleClick?: () => void;
}) {
  return (
    <div
      onClick={handleClick}
      className={`info-card ${active ? "active" : ""} ${info ? "info" : ""}`}
    >
      <span>{status}</span>
      <strong className="info-card__count">{count}</strong>
    </div>
  );
}
