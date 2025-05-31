import React from "react";

export default function InfoCard({
  status,
  count,
  active = false,
}: {
  status: string;
  count: number;
  active?: boolean;
}) {
  return (
    <div className={`info-card ${active ? "active" : ""}`}>
      <span>{status}</span>
      <strong>{count}</strong>
    </div>
  );
}
