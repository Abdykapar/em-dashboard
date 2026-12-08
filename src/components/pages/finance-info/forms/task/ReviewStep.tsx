import React from "react";
import { fmtShort } from "../../utils";
import { BUDGET_ROWS, PRIORITIES, STATUS_OPTIONS } from "./options";
import { DraftInfo, TaskDraft, fmtTg } from "./model";

function ReviewRow({ label, children, className }: { label: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className="rc-row">
      <span className="rc-key">{label}</span>
      <span className={"rc-val" + (className ? " " + className : "")}>{children}</span>
    </div>
  );
}

/** Step 4: read-only summary before saving. */
export default function ReviewStep({ draft, info, missingSteps }: { draft: TaskDraft; info: DraftInfo; missingSteps: string[] }) {
  const { phase, floor, member, categoryLabel, plan, fact, planTotal, startDate, endDate, days } = info;
  const priority = PRIORITIES.find((p) => p.id === draft.priority)?.label;
  const status = STATUS_OPTIONS.find(([v]) => v === draft.status)?.[1];

  return (
    <>
      <div className="review-card">
        <div className="rc-title">Основное</div>
        <ReviewRow label="Задача">{draft.name || "—"}</ReviewRow>
        <ReviewRow label="Фаза / этаж">{phase ? `${phase.name} · ${floor?.name ?? "—"}` : "—"}</ReviewRow>
        <ReviewRow label="Категория">{categoryLabel ?? "—"}</ReviewRow>
        <ReviewRow label="Приоритет · статус">{priority} · {status}</ReviewRow>
        <ReviewRow label="Ответственный">{member?.name ?? "Не назначен"}</ReviewRow>
      </div>

      <div className="review-card">
        <div className="rc-title">График</div>
        <ReviewRow label="Сроки">{startDate && endDate ? `${fmtShort(startDate)} – ${fmtShort(endDate)} · ${days} дн.` : "—"}</ReviewRow>
        <ReviewRow label="Зависит от">{draft.dependsOn || "—"}</ReviewRow>
      </div>

      <div className="review-card">
        <div className="rc-title">Бюджет</div>
        {BUDGET_ROWS.map((r) => (
          <ReviewRow key={r.k} label={`${r.ico} ${r.n}`}>
            {fmtTg(plan[r.k])}
            {fact[r.k] ? <span className="rc-fact"> · факт {fmtTg(fact[r.k])}</span> : null}
          </ReviewRow>
        ))}
        <ReviewRow label={<b>Итого</b>} className="accent">{fmtTg(planTotal)}</ReviewRow>
      </div>

      {missingSteps.length > 0 && <div className="field-error">Заполните обязательные поля: {missingSteps.join(", ")}</div>}
    </>
  );
}
