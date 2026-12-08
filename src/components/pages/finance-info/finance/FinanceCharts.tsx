"use client";

import React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { LineChart } from "@mui/x-charts/LineChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { ChartsReferenceLine } from "@mui/x-charts/ChartsReferenceLine";
import { PhaseFinance, fmtMln } from "../utils";
import { useChartColors } from "../hooks/useChartColors";

const mlnTick = (v: number) => Math.round(v / 1e6) + "м";
const mlnValue = (v: number | null) => (v == null ? null : fmtMln(v) + " ₸");

/** Spreads each phase's plan over the project months (weights 2/6/4/2) */
function schedule(D: PhaseFinance[], mo: number) {
  const w = [2, 6, 4, 2];
  const sw = w.reduce((a, b) => a + b, 0);
  let m = 0;
  const res = D.map((d, i) => {
    const len = Math.max(1, Math.round((w[i % 4] / sw) * mo));
    const r = { d, from: m, len };
    m += len;
    return r;
  });
  if (res.length) res[res.length - 1].len += mo - m;
  return res;
}

interface CurveProps {
  D: PhaseFinance[];
  months: number;
  fixed: number; // млн/мес
  price: number; // млн
  rate: number; // кв/мес
  cur: number; // текущий месяц
}

export function MoneyCurve({ D, months: mo, fixed, price, rate, cur: curIn }: CurveProps) {
  const c = useChartColors();
  const fact = D.reduce((s, d) => s + d.fact, 0);
  const mPlan = new Array(mo).fill(0);
  schedule(D, mo).forEach((x) => {
    for (let i = 0; i < x.len; i++) if (x.from + i < mo) mPlan[x.from + i] += x.d.plan / x.len;
  });
  const cum: number[] = [];
  mPlan.reduce((a, v, i) => (cum[i] = a + v), 0);
  const cur = Math.min(Math.max(curIn, 1), mo);
  const fx = fixed * 1e6, rv = rate * price * 1e6;
  // fact grows along an ease-in curve up to the current month, nothing after
  const factLine = cum.map((_, i) => (i >= cur ? null : i === cur - 1 ? fact : ((fact * (i + 1)) / cur) * ((i + 1) / cur)));
  const expCum = cum.map((v, i) => v + fx * (i + 1));
  const salCum = cum.map((_, i) => rv * (i + 1));
  const planNow = cum[cur - 1] || 0;
  const diff = fact - planNow;

  return (
    <>
      <LineChart
        height={270}
        xAxis={[{ scaleType: "point", data: cum.map((_, i) => i + 1), valueFormatter: (v: number) => `${v}-й мес.`, tickLabelStyle: { fontSize: 10 } }]}
        yAxis={[{ valueFormatter: mlnTick, width: 44, tickLabelStyle: { fontSize: 10 } }]}
        grid={{ horizontal: true }}
        series={[
          { id: "plan", label: "План стройки", data: cum, color: c.muted, showMark: false, valueFormatter: mlnValue },
          { id: "fact", label: "Факт стройки", data: factLine, color: c.blue, showMark: ({ index }) => index === cur - 1, valueFormatter: mlnValue },
          { id: "exp", label: "Все расходы", data: expCum, color: c.red, showMark: false, valueFormatter: mlnValue },
          { id: "sales", label: "Продажи", data: salCum, color: c.green, showMark: false, valueFormatter: mlnValue },
        ]}
        sx={{
          "& .MuiLineElement-series-plan, & [data-series='plan']": { strokeDasharray: "5 4" },
          "& .MuiLineElement-root": { strokeWidth: 2.5 },
        }}
      />
      <div className="chart-note" style={{ color: diff > 0 ? "var(--red)" : "var(--green)" }}>
        К {cur}-му месяцу по плану {fmtMln(planNow)}, факт {fmtMln(fact)}: {diff > 0 ? "опережаем расход на " : "отстаём от плана на "}
        {fmtMln(Math.abs(diff))}
      </div>
    </>
  );
}

export function CoverageChart({ cost, price: priceM, sold }: { cost: number; price: number; sold: number }) {
  const c = useChartColors();
  const price = priceM * 1e6;
  if (!price || !cost) return <div className="fn-hint">Укажите цену квартиры и издержки</div>;
  const nMax = Math.max(Math.ceil(cost / price) + 2, 5);
  const rows = Array.from({ length: nMax }, (_, i) => i + 1);
  const pcts = rows.map((n) => Math.round(((n * price) / cost) * 100));
  const maxPct = Math.max(pcts[pcts.length - 1], 130);
  const curPct = Math.round(((sold * price) / cost) * 100);

  return (
    <>
      <BarChart
        layout="horizontal"
        height={nMax * 32 + 60}
        hideLegend
        yAxis={[{
          scaleType: "band",
          data: rows,
          width: 64,
          valueFormatter: (n: number, ctx) => (ctx.location === "tick" && n === sold ? `▶ ${n} кв.` : `${n} кв.`),
        }]}
        xAxis={[{
          min: 0,
          max: maxPct,
          valueFormatter: (v: number) => v + "%",
          colorMap: { type: "piecewise", thresholds: [100], colors: [c.orange, c.green] },
        }]}
        series={[{
          data: pcts,
          valueFormatter: (v, { dataIndex }) => (v == null ? null : `${v}% покрытия · выручка ${fmtMln((dataIndex + 1) * price)}`),
        }]}
        barLabel={(item) => (item.value ?? 0) + "%"}
        borderRadius={5}
        grid={{ vertical: true }}
        sx={{ "& .MuiBarLabel-root": { fill: "#fff", fontWeight: 700, fontSize: 11 } }}
      >
        <ChartsReferenceLine
          x={100}
          label="100% — издержки покрыты"
          labelAlign="start"
          lineStyle={{ stroke: c.green, strokeDasharray: "4 3", strokeWidth: 2 }}
          labelStyle={{ fill: c.green, fontSize: 10, fontWeight: 700 }}
        />
      </BarChart>
      <div className="chart-footer">
        <span>
          Сейчас продано <b>{sold}</b> кв. = <b style={{ color: curPct >= 100 ? "var(--green)" : "var(--orange)" }}>{curPct}%</b> покрытия
        </span>
        <span className="chart-footer-min">Минимум: {Math.ceil(cost / price)} кв./мес</span>
      </div>
    </>
  );
}

export function Donut({ parts, total }: { parts: { id: string; label: string; v: number; c: string }[]; total: number }) {
  return (
    <div className="fn-donut-chart">
      <PieChart
        width={120}
        height={120}
        hideLegend
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        series={[{
          data: parts.map((p) => ({ id: p.id, value: p.v, label: p.label, color: p.c })),
          innerRadius: 36,
          outerRadius: 58,
          paddingAngle: 1,
          cornerRadius: 2,
          valueFormatter: (item) => fmtMln(item.value) + " ₸",
        }]}
      />
      <div className="fn-donut-center">
        <b>{Math.round(total / 1e6)}</b>
        <span>млн ₸ всего</span>
      </div>
    </div>
  );
}
