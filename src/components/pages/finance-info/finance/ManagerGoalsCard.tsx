import React from "react";
import { Deal, TeamMember } from "../data";
import { fmtMln } from "../utils";
import { Avatar, FnCard, ProgressBar } from "../shared/ui";
import { TargetIcon } from "../shared/icons";
import { BreakEven, isOpenDeal } from "./calc";

interface Props {
  be: BreakEven;
  managers: TeamMember[];
  deals: Deal[];
  /** apartments sold this month per manager (TeamMember id) */
  soldBy: Record<string, number>;
  onSoldChange: (memberId: string, sold: number) => void;
}

/** Team sales target split evenly between sales managers. */
export default function ManagerGoalsCard({ be, managers, deals, soldBy, onSoldChange }: Props) {
  return (
    <FnCard
      className="manager-goals"
      icon={<TargetIcon />}
      title="Цель для каждого менеджера"
      sub="на этот месяц"
      hint="Общая цель команды делится поровну между менеджерами. Впишите, сколько квартир каждый уже продал в этом месяце — полоса покажет, сколько ему осталось."
    >
      <div className="manager-goals-summary">
        <div>
          <div className="manager-goals-caption">Цель всей команды</div>
          <div className="fn-big">
            {be.need} <span>кв. / мес</span>
          </div>
        </div>
        <div className="manager-goals-math">
          = <b>{fmtMln(be.cost)}</b> выручки в месяц
          <br />= одна продажа примерно раз в <b>{be.daysPerSale} дн.</b> всей командой
          <br />Менеджеров: <b>{managers.length}</b>, делим поровну
        </div>
      </div>
      <div className="manager-goals-grid">
        {managers.map((m) => (
          <ManagerCard
            key={m.id}
            member={m}
            be={be}
            openDeals={deals.filter((d) => d.manager === m.id && isOpenDeal(d)).length}
            sold={soldBy[m.id] || 0}
            onSoldChange={(n) => onSoldChange(m.id, n)}
          />
        ))}
      </div>
    </FnCard>
  );
}

function ManagerCard({ member, be, openDeals, sold, onSoldChange }: {
  member: TeamMember; be: BreakEven; openDeals: number; sold: number; onSoldChange: (n: number) => void;
}) {
  const target = be.shareApts;
  const done = sold >= target;
  const monthsPerSale = target > 0 ? Math.max(1, Math.round(1 / target)) : 0;

  return (
    <div className="fn-mgr">
      <div className="top">
        <Avatar initials={member.ava} color={member.color} size="md" />
        <div>
          <div className="name">{member.name}</div>
          <div className="meta">в воронке: {openDeals} сделок</div>
        </div>
      </div>
      <div className="goal">Его цель на месяц</div>
      <div className="big">{fmtMln(be.shareMoney)}</div>
      <div className="every">
        ≈ 1 квартира раз в <b>{monthsPerSale} мес.</b>
      </div>
      <div className="sold">
        Продал, кв.:
        <input type="number" min={0} value={sold} onChange={(e) => onSoldChange(Math.max(+e.target.value || 0, 0))} />
      </div>
      <ProgressBar value={(sold / Math.max(target, 0.01)) * 100} color={done ? "var(--green)" : "var(--blue)"} />
      <div className={"result" + (done ? " done" : "")}>
        {done ? "✓ Цель выполнена" : `Осталось: ${fmtMln(Math.max(be.shareMoney - sold * be.price, 0))}`}
      </div>
    </div>
  );
}
