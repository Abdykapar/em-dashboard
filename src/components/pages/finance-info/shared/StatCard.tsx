import React from "react";
import { tint } from "../utils";

interface Props {
  icon: React.ReactNode;
  color: string;
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  subColor?: string;
  badge?: string;
  /** paint the value in `color` */
  coloredValue?: boolean;
  valueSize?: number;
}

/** KPI tile: tinted icon (+ optional badge), big value, label and a trend line. */
export default function StatCard({ icon, color, label, value, sub, subColor, badge, coloredValue, valueSize }: Props) {
  const accent = { background: tint(color, 10), color };
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon" style={accent}>{icon}</div>
        {badge && <span className="stat-badge" style={accent}>{badge}</span>}
      </div>
      <div className="stat-value" style={{ color: coloredValue ? color : undefined, fontSize: valueSize }}>
        {value}
      </div>
      <div className="stat-label">{label}</div>
      {sub !== undefined && (
        <div className="stat-trend" style={{ color: subColor || "var(--muted)" }}>
          {sub}
        </div>
      )}
    </div>
  );
}
