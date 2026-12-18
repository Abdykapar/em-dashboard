import React from "react";
import { FN_CATS } from "../constants";
import { fmtMln } from "../utils";
import { FnCard } from "../shared/ui";
import { PieChartIcon } from "../shared/icons";
import { CategoryTotals } from "./calc";
import { Donut } from "./FinanceCharts";

/** Budget split by category: donut + list with plan, share and spent. */
export default function CategoryCard({ cats, total }: { cats: CategoryTotals; total: number }) {
  const biggest = [...FN_CATS].sort((a, b) => cats.plan[b.k] - cats.plan[a.k])[0];

  return (
    <FnCard
      icon={<PieChartIcon />}
      title="По категориям"
      sub="доля от плана"
      hint="На что уходят деньги: люди — зарплаты и бригады, материалы — бетон, арматура, кирпич, техника — аренда машин, прочее — накладные расходы."
    >
      <div className="fn-donut">
        <Donut parts={FN_CATS.map((c) => ({ id: c.k, label: c.n, v: cats.plan[c.k], c: c.c }))} total={total} />
        <div className="fn-donut-note">
          Самая большая статья:
          <br />
          <b>{biggest.n}</b>
        </div>
      </div>
      {FN_CATS.map((c) => (
        <div className="fn-cat" key={c.k}>
          <span className="sw" style={{ background: c.c }} />
          {c.n}
          <span className="v">
            {fmtMln(cats.plan[c.k])}
            <small>
              {total ? Math.round((cats.plan[c.k] / total) * 100) : 0}% · освоено {fmtMln(cats.fact[c.k])}
            </small>
          </span>
        </div>
      ))}
    </FnCard>
  );
}
