"use client";

import React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { ChartsReferenceLine } from "@mui/x-charts/ChartsReferenceLine";
import { Delivery } from "../data";
import { DELIVERY_STATUS, MONTHS } from "../constants";
import { DAY, fmtNum, fmtShort, today0 } from "../utils";
import { useChartColors } from "../hooks/useChartColors";
import { EmptyState } from "../shared/ui";
import type { MaterialLookup } from "./SkladTab";

/** "Янв", "Фев", … */
const monthShort = (d: Date) => MONTHS[d.getMonth()].slice(0, 3);

/** Window shown by the timeline: from the first delivery's month to one month after the last. */
export function deliveryWindow(list: Delivery[]) {
  if (!list.length) return null;
  const all = list.map((d) => d.datePlan.getTime());
  const a = new Date(Math.min(...all)), b = new Date(Math.max(...all));
  return { min: new Date(a.getFullYear(), a.getMonth(), 1), max: new Date(b.getFullYear(), b.getMonth() + 2, 0) };
}

export const deliveryRangeLabel = (list: Delivery[]) => {
  const w = deliveryWindow(list);
  return w ? `${monthShort(w.min)} ${w.min.getFullYear()} — ${monthShort(w.max)} ${w.max.getFullYear()}` : "—";
};

/**
 * Delivery timeline as a horizontal stacked bar chart: an invisible offset bar
 * positions each delivery; the visible bar spans from its month start to the planned date.
 */
export default function DeliveriesChart({ deliveries, materialById }: { deliveries: Delivery[]; materialById: MaterialLookup }) {
  const c = useChartColors();
  const w = deliveryWindow(deliveries);
  if (!w) return <EmptyState>Поставок нет</EmptyState>;

  const dayOf = (d: Date) => Math.round((d.getTime() - w.min.getTime()) / DAY);
  const total = dayOf(w.max) + 1;
  const todayOff = dayOf(today0());
  const rows = deliveries.map((d) => {
    const start = dayOf(new Date(d.datePlan.getFullYear(), d.datePlan.getMonth(), 1));
    return { d, start, len: Math.max(dayOf(d.datePlan) - start, 2) };
  });
  const monthTicks: number[] = [];
  for (let m = new Date(w.min); m <= w.max; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) monthTicks.push(dayOf(m));

  const colors: Record<Delivery["status"], string> = { done: c.green, expect: c.greenSoft, transit: c.blue, delay: c.red };
  const statuses = (Object.keys(DELIVERY_STATUS) as Delivery["status"][]).filter((s) => rows.some((r) => r.d.status === s));

  return (
    <BarChart
      layout="horizontal"
      height={rows.length * 34 + 60}
      hideLegend
      margin={{ right: 16 }}
      yAxis={[{
        scaleType: "band",
        data: rows.map((_, i) => i),
        width: 130,
        valueFormatter: (i: number) => materialById(rows[i]?.d.mat ?? "")?.name ?? "—",
        tickLabelStyle: { fontSize: 12 },
      }]}
      xAxis={[{
        min: 0,
        max: total,
        tickInterval: monthTicks,
        valueFormatter: (v: number) => {
          const d = new Date(w.min.getTime() + v * DAY);
          return monthShort(d) + (d.getFullYear() !== today0().getFullYear() ? " " + d.getFullYear() : "");
        },
        tickLabelStyle: { fontSize: 10 },
      }]}
      series={[
        // invisible offset; hidden from tooltip by returning null
        { id: "offset", data: rows.map((r) => r.start), stack: "d", color: "transparent", valueFormatter: () => null },
        ...statuses.map((s) => ({
          id: s,
          label: DELIVERY_STATUS[s],
          stack: "d",
          color: colors[s],
          data: rows.map((r) => (r.d.status === s ? r.len : null)),
          valueFormatter: (v: number | null, { dataIndex }: { dataIndex: number }) => {
            if (v == null) return null;
            const d = rows[dataIndex].d;
            return `${fmtNum(d.qty)} ${d.unit} · до ${fmtShort(d.datePlan)} · ${d.supplier}`;
          },
        })),
      ]}
      borderRadius={6}
      grid={{ vertical: true }}
    >
      {todayOff >= 0 && todayOff <= total && (
        <ChartsReferenceLine
          x={todayOff}
          label="Сегодня"
          labelAlign="start"
          lineStyle={{ stroke: c.blue, strokeWidth: 1.5, opacity: 0.6 }}
          labelStyle={{ fill: c.blue, fontSize: 10, fontWeight: 500 }}
        />
      )}
    </BarChart>
  );
}
