import React from "react";
import { Tone } from "../constants";
import { PhaseFinance, fmtMln, tint } from "../utils";
import { Badge, Dot, FnCard, ProgressBar } from "../shared/ui";
import { LayersIcon } from "../shared/icons";

const spendState = (spentPct: number): { tone: Tone; label: string } =>
  spentPct >= 100 ? { tone: "green", label: "завершена" } : spentPct > 0 ? { tone: "blue", label: "в работе" } : { tone: "muted", label: "не начата" };

/** Spent vs. planned budget for every phase. */
export default function PhaseSpendCard({ D }: { D: PhaseFinance[] }) {
  return (
    <FnCard
      icon={<LayersIcon />}
      title="Расходы по фазам"
      sub="план / факт, ₸"
      hint="Тёмная полоса — уже потрачено, светлая — весь бюджет фазы. Чем длиннее тёмная, тем ближе фаза к завершению по деньгам."
    >
      {D.map((d) => {
        const spent = d.plan ? Math.min((d.fact / d.plan) * 100, 100) : 0;
        const state = spendState(spent);
        return (
          <div className="fn-ph" key={d.ph.id}>
            <div className="fn-ph-top">
              <Dot color={d.ph.color} size={9} />
              {d.ph.name} — {d.ph.subtitle}
              <Badge tone={state.tone}>{state.label}</Badge>
              <span className="nums">
                {fmtMln(d.fact)} / {fmtMln(d.plan)} · {Math.round(spent)}%
              </span>
            </div>
            <ProgressBar value={spent} color={d.ph.color} track={tint(d.ph.color, 13)} />
          </div>
        );
      })}
    </FnCard>
  );
}
