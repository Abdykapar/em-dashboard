import React from "react";
import { aptWord, fmtMln } from "../utils";
import { ProgressBar } from "../shared/ui";
import { HomeIcon } from "../shared/icons";
import { ASSUMPTION_INPUTS, Assumptions, BreakEven } from "./calc";

interface Props {
  be: BreakEven;
  assumptions: Assumptions;
  onChange: (next: Assumptions) => void;
}

/** "How many apartments to sell this month" with editable assumptions. */
export default function SalesPlanCard({ be, assumptions, onChange }: Props) {
  const { need, sold, gap, ok, cost, price, burn, fixed, pipeline } = be;
  const statusColor = ok ? "var(--green)" : "var(--orange)";

  return (
    <div className="fn-card sales-plan">
      <div className="fn-h"><span className="fn-h-icon"><HomeIcon /></span><span>План продаж на месяц</span></div>
      <div className="sales-plan-body">
        <div>
          <div className="sales-plan-text">Нужно продать</div>
          <div className="sales-plan-need">
            <div className="fn-big" style={{ color: ok ? "var(--green)" : "var(--blue)" }}>{need}</div>
            <div className="sales-plan-unit">{aptWord(need)}</div>
          </div>
          <div className="sales-plan-text">
            на сумму <b>{fmtMln(need * price)}</b> · покрыть издержки <b>{fmtMln(cost)}</b> в месяц
          </div>
        </div>
        <div className="sales-plan-progress">
          <div className="sales-plan-progress-head">
            <span>Продано: <b>{sold}</b> из {need}</span>
            <b style={{ color: statusColor }}>{ok ? "✓ Цель выполнена" : "Осталось продать: " + gap}</b>
          </div>
          <ProgressBar value={(sold / Math.max(need, 1)) * 100} color={statusColor} height={12} />
          <div className="fn-footnote">
            Откуда цифра: стройка {fmtMln(burn)} + постоянные {fmtMln(fixed)} в месяц · квартира {fmtMln(price)} · в воронке {fmtMln(pipeline)}
          </div>
        </div>
      </div>
      <details className="fn-det">
        <summary>Изменить допущения (срок, издержки, цена квартиры)</summary>
        <div className="fn-inputs">
          {ASSUMPTION_INPUTS.map((input) => (
            <div className="row" key={input.key}>
              <label>{input.label}</label>
              <input
                type="number"
                min={0}
                step={1}
                value={assumptions[input.key]}
                onChange={(e) => onChange({ ...assumptions, [input.key]: Math.max(+e.target.value || 0, 0) })}
              />
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
