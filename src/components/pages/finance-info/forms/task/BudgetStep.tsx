import React from "react";
import { tint } from "../../utils";
import { Field, SimpleSelect } from "../fields";
import { BUDGET_ROWS, PAY_TYPES } from "./options";
import { DraftInfo, Money, SetDraftField, TaskDraft, fmtTg } from "./model";

/** Step 2: plan/actual amounts per category, payment terms. */
export default function BudgetStep({ draft, set, info }: { draft: TaskDraft; set: SetDraftField; info: DraftInfo }) {
  const { planTotal, factTotal } = info;
  const setMoney = (field: "plan" | "fact", key: keyof Money, value: string) => set(field, { ...draft[field], [key]: value });
  const overrun = factTotal > planTotal;

  return (
    <>
      <div className="bic-head">
        <span>Статья</span>
        <span>План, ₸</span>
        <span className="fact">Факт, ₸</span>
      </div>
      {BUDGET_ROWS.map((r) => (
        <div className="bic-row" key={r.k}>
          <div className="bic-label">
            <span className="bic-icon" style={{ background: tint(r.c, 14) }}>{r.ico}</span>
            <div>
              <div className="bic-title">{r.n}</div>
              <div className="bic-sub">{r.sub}</div>
            </div>
          </div>
          <input className="form-input" type="number" min={0} placeholder="0" value={draft.plan[r.k]} onChange={(e) => setMoney("plan", r.k, e.target.value)} />
          <input className="form-input bic-actual" type="number" min={0} placeholder="0" value={draft.fact[r.k]} onChange={(e) => setMoney("fact", r.k, e.target.value)} />
        </div>
      ))}

      <div className="bic-totals">
        <div className="review-card">
          <div className="rc-title">Итого план</div>
          <div className="bic-total plan">{fmtTg(planTotal)}</div>
        </div>
        <div className="review-card">
          <div className="rc-title">Итого факт</div>
          <div className="bic-total fact">{fmtTg(factTotal)}</div>
        </div>
      </div>

      {planTotal > 0 && factTotal > 0 && factTotal !== planTotal && (
        <div className={"bic-variance " + (overrun ? "over" : "under")}>
          {overrun
            ? `⚠️ Перерасход ${fmtTg(factTotal - planTotal)} (+${Math.round(((factTotal - planTotal) / planTotal) * 100)}%)`
            : `✓ Экономия ${fmtTg(planTotal - factTotal)}`}
        </div>
      )}

      <div className="form-row cols2">
        <Field label="Тип оплаты">
          <SimpleSelect value={draft.payType} onChange={(v) => set("payType", v)} options={PAY_TYPES} />
        </Field>
        <Field label="Поставщик / Подрядчик">
          <input className="form-input" value={draft.supplier} onChange={(e) => set("supplier", e.target.value)} placeholder="ТОО «Название»" />
        </Field>
      </div>
      <Field label="Примечание к бюджету">
        <textarea
          className="form-textarea"
          value={draft.budgetNote}
          onChange={(e) => set("budgetNote", e.target.value)}
          placeholder="Реквизиты, условия договора, ссылка на смету..."
        />
      </Field>
    </>
  );
}
