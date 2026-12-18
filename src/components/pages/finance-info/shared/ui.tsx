// Small presentational pieces reused across the Finance info tabs.
import React from "react";
import { Tone } from "../constants";
import { cx } from "../utils";

/** Card title row: icon + title, optional subtitle and right-aligned actions. */
export function CardHeader({ icon, title, sub, className, children }: {
  icon?: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cx("card-header", className)}>
      <div className="ch-main">
        {icon && <span className="ch-icon">{icon}</span>}
        <div>
          <div className="ch-title">{title}</div>
          {sub && <div className="ch-sub">{sub}</div>}
        </div>
      </div>
      {children && <div className="card-actions">{children}</div>}
    </div>
  );
}

/** Finance-style card: icon + heading, grey subheading and an explanatory hint. */
export function FnCard({ icon, title, sub, hint, className, children }: {
  icon?: React.ReactNode;
  title?: React.ReactNode;
  sub?: React.ReactNode;
  hint?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cx("fn-card", className)}>
      {title && (
        <div className="fn-h">
          {icon && <span className="fn-h-icon">{icon}</span>}
          <span>{title}</span>
          {sub && <span className="fn-sub">{sub}</span>}
        </div>
      )}
      {hint && <div className="fn-hint">{hint}</div>}
      {children}
    </div>
  );
}

/** Horizontal bar (0–100). `track` paints a tinted full-width layer under the fill. */
export function ProgressBar({ value, color, track, thin, height, className }: {
  value: number;
  color: string;
  track?: string;
  thin?: boolean;
  height?: number;
  className?: string;
}) {
  const width = Math.min(Math.max(value, 0), 100);
  return (
    <div className={cx("fi-bar", thin && "thin", className)} style={height ? { height } : undefined}>
      {track && <i style={{ width: "100%", background: track }} />}
      <i style={{ width: width + "%", background: color }} />
    </div>
  );
}

/** Round initials badge. */
export function Avatar({ initials, color, size = "sm", title }: {
  initials: string;
  color: string;
  size?: "sm" | "md" | "lg";
  title?: string;
}) {
  return (
    <span className={"fi-ava " + size} style={{ background: color }} title={title}>
      {initials}
    </span>
  );
}

export function Dot({ color, size = 8, className }: { color: string; size?: number; className?: string }) {
  return <span className={cx("fi-dot", className)} style={{ background: color, width: size, height: size }} />;
}

export function Badge({ tone, className, children }: { tone: Tone; className?: string; children: React.ReactNode }) {
  return <span className={cx("fi-badge", "tone-" + tone, className)}>{children}</span>;
}

export function EmptyState({ icon, className, children }: { icon?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cx("fi-empty", className)}>
      {icon && <div className="fi-empty-icon">{icon}</div>}
      {children}
    </div>
  );
}

export interface LegendItem { color: string; label: string; border?: string }

/** Colour key; `line` swatches are thin bars, `square` ones small squares. */
export function Legend({ items, variant = "square", children }: { items: LegendItem[]; variant?: "square" | "line"; children?: React.ReactNode }) {
  return (
    <div className="fi-legend">
      {items.map((item) => (
        <span key={item.label} className="fi-legend-item">
          <i className={"fi-swatch " + variant} style={{ background: item.color, borderColor: item.border }} />
          {item.label}
        </span>
      ))}
      {children}
    </div>
  );
}

/** Button group where exactly one option is active. */
export function Segmented<T extends string>({ options, value, onChange, className }: {
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div className={cx("seg", className)}>
      {options.map(([id, label]) => (
        <button type="button" key={id} className={value === id ? "active" : ""} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
