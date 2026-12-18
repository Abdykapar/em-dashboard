import React from "react";
import { Need } from "../data";
import { cx, fmtNum } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { CardHeader, EmptyState } from "../shared/ui";
import { ClipboardCheckIcon } from "../shared/icons";

/** Nothing received yet, but enough is on the way. */
const onTheWay = (n: Need) => n.ok === null && n.received === 0;
const arrivedColor = (n: Need) => (onTheWay(n) ? "var(--blue)" : n.ok === false ? "var(--orange)" : "var(--green)");
/** ok: true → covered, false → shortage, null → covered by deliveries on the way */
const deficitClass = (n: Need) => (n.ok === true ? "sk-ok" : n.ok === false ? "sk-deficit" : "sk-pending");
const deficitLabel = (n: Need) => (n.ok === true ? "—" : n.ok === null ? "В пути" : `−${fmtNum(n.deficit)} ${n.unit}`);

/** Norm vs. received per material (from the backend), with a shortcut to order the shortage. */
export default function NeedsTable({ needs, openDialog }: { needs: Need[]; openDialog: OpenDialog }) {
  return (
    <div className="card">
      <CardHeader icon={<ClipboardCheckIcon />} title="Потребность по фазам" sub="план и факт" />
      {!needs.length && <EmptyState>Материалов пока нет</EmptyState>}
      {!!needs.length && (
        <div className="table-scroll">
          <table className="tt-table sk-needs-table">
            <thead>
              <tr><th>Материал</th><th>По плану</th><th>Пришло</th><th>Дефицит</th></tr>
            </thead>
            <tbody>
              {needs.map((n) => (
                <tr key={n.materialId}>
                  <td>
                    <div className="cell-title regular">{n.name}</div>
                    <div className="cell-sub flush">{n.phase || "—"}</div>
                  </td>
                  <td className="sk-plan">{fmtNum(n.norm)} {n.unit}</td>
                  <td className={cx(onTheWay(n) && "sk-transit")} style={{ color: arrivedColor(n) }}>
                    {onTheWay(n) ? "В пути" : `${fmtNum(n.received)} ${n.unit}`}
                  </td>
                  <td className={deficitClass(n)}>
                    {deficitLabel(n)}
                    {n.ok === false && (
                      <button className="tt-pay sk-order-btn" onClick={() => openDialog({ kind: "delivery", materialId: n.materialId })}>Заказать</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
