import React from "react";
import { CatKey, FN_CATS } from "../constants";
import { PhaseFinance } from "../utils";
import { Dot, FnCard } from "../shared/ui";
import { GridIcon } from "../shared/icons";

const mln = (v: number) => (v / 1e6).toFixed(1);

/** Planned budget as a phase × category table with totals. */
export default function PhaseCategoryMatrix({ D, cats, total }: { D: PhaseFinance[]; cats: Record<CatKey, number>; total: number }) {
  return (
    <FnCard icon={<GridIcon />} title="Фаза × категория" sub="плановый бюджет, млн ₸">
      <div className="table-scroll">
        <table className="fn-tbl">
          <tbody>
            <tr>
              <th>Фаза</th>
              {FN_CATS.map((c) => (
                <th key={c.k}>{c.n}</th>
              ))}
              <th>Итого</th>
            </tr>
            {D.map((d) => (
              <tr key={d.ph.id}>
                <td>
                  <Dot color={d.ph.color} />
                  {d.ph.name} · {d.ph.subtitle}
                </td>
                {FN_CATS.map((c) => (
                  <td key={c.k}>{mln(d.cat[c.k])}</td>
                ))}
                <td><b>{mln(d.plan)}</b></td>
              </tr>
            ))}
            <tr className="tot">
              <td>Всего</td>
              {FN_CATS.map((c) => (
                <td key={c.k}>{mln(cats[c.k])}</td>
              ))}
              <td>{mln(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="fn-footnote">Разбивка по категориям — по бюджету задач, где он указан, иначе по типовой структуре фазы.</div>
    </FnCard>
  );
}
