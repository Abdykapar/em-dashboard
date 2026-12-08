// Form building blocks shared by all Finance info dialogs.
import React from "react";

export const PHASE_COLORS = ["#1e6ef4", "#1a1a2e", "#16a34a", "#d97706", "#dc2626", "#7c3aed", "#0891b2", "#be185d"];
export const TEAM_COLORS = ["#1e6ef4", "#059669", "#d97706", "#7c3aed", "#be185d", "#0891b2", "#6b7280", "#dc2626"];

/** Parses a numeric input; empty → 0 */
export const num = (v: string) => {
  const n = parseFloat(v.replace(",", "."));
  return Number.isFinite(n) ? n : 0;
};

/** Input class with the red "invalid" state when the field has an error. */
export const fieldClass = (base: "form-input" | "form-select" | "form-textarea", error?: string) => base + (error ? " invalid" : "");

/** Label + control + error (or hint) underneath. */
export function Field({ label, required, error, hint, children }: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="form-group">
      <label className="form-label">
        {label}
        {required && <span className="req">*</span>}
      </label>
      {children}
      {error ? <div className="field-error">{error}</div> : hint ? <div className="form-hint">{hint}</div> : null}
    </div>
  );
}

/** Option given as plain text, or as [value, label]. */
export type SelectOption = string | readonly [string, string];

export function SimpleSelect({ value, onChange, options }: { value: string; onChange: (value: string) => void; options: readonly SelectOption[] }) {
  return (
    <select className="form-select" value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => {
        const [v, label] = typeof o === "string" ? [o, o] : o;
        return <option key={v} value={v}>{label}</option>;
      })}
    </select>
  );
}

export function ColorDots({ colors, value, onChange }: { colors: string[]; value: string; onChange: (c: string) => void }) {
  return (
    <div className="color-dots">
      {colors.map((c) => (
        <button
          type="button"
          key={c}
          aria-label={c}
          className={"color-dot" + (value === c ? " selected" : "")}
          style={{ background: c, ["--dot" as string]: c }}
          onClick={() => onChange(c)}
        />
      ))}
    </div>
  );
}
