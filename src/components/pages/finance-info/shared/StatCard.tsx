import React from "react";

interface Props {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  /** value colour (defaults to the accent blue) */
  color?: string;
  subColor?: string;
  valueSize?: number;
}

/** KPI card: icon + label, big value, small caption. */
export default function StatCard({ icon, label, value, sub, color, subColor, valueSize }: Props) {
  return (
    <div className="stat-card">
      <div className="stat-head">
        <span className="stat-icon">{icon}</span>
        <span className="stat-label">{label}</span>
      </div>
      <div className="stat-value" style={{ color, fontSize: valueSize }}>{value}</div>
      {sub !== undefined && <div className="stat-trend" style={{ color: subColor }}>{sub}</div>}
    </div>
  );
}
