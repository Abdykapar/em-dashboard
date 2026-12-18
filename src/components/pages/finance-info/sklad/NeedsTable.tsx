import React from "react";
import { Material, Need, needs } from "../data";
import { cx } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { CardHeader } from "../shared/ui";
import { ClipboardCheckIcon } from "../shared/icons";

const inTransit = (n: Need) => n.came === "В пути";
const arrivedColor = (n: Need) => (inTransit(n) ? "var(--blue)" : n.ok === false ? "var(--orange)" : "var(--green)");
/** ok: true → covered, false → shortage, null → pending */
const deficitClass = (n: Need) => (n.ok === true ? "sk-ok" : n.ok === false ? "sk-deficit" : "sk-pending");

/** Planned vs. delivered quantities per phase, with a shortcut to order the shortage. */
export default function NeedsTable({ materials, openDialog }: { materials: Material[]; openDialog: OpenDialog }) {
  const order = (n: Need) => openDialog({ kind: "delivery", materialId: materials.find((m) => m.name === n.name)?.id });

  return (
    <div className="card">
      <CardHeader icon={<ClipboardCheckIcon />} title="Потребность по фазам" sub="план и факт" />
      <div className="table-scroll">
        <table className="tt-table sk-needs-table">
          <thead>
            <tr><th>Материал</th><th>По плану</th><th>Пришло</th><th>Дефицит</th></tr>
          </thead>
          <tbody>
            {needs.map((n) => (
              <tr key={n.name}>
                <td>
                  <div className="cell-title regular">{n.name}</div>
                  <div className="cell-sub flush">{n.phase}</div>
                </td>
                <td className="sk-plan">{n.plan}</td>
                <td className={cx(inTransit(n) && "sk-transit")} style={{ color: arrivedColor(n) }}>{n.came}</td>
                <td className={deficitClass(n)}>
                  {n.deficit}
                  {n.ok === false && <button className="tt-pay sk-order-btn" onClick={() => order(n)}>Заказать</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
