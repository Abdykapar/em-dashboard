import React, { useMemo, useState } from "react";
import { Deal, DealInput, Phase, TeamMember } from "../data";
import { allTasks, financeData, fmtMln, sumBy } from "../utils";
import StatCard from "../shared/StatCard";
import { FnCard } from "../shared/ui";
import { AlertCircleIcon, ChartIcon, CheckCircleIcon, HomeIcon, PieChartIcon, TrendUpIcon, WalletIcon } from "../shared/icons";
import { Assumptions, breakEven, categoryTotals } from "./calc";
import { CoverageChart, MoneyCurve } from "./FinanceCharts";
import PhaseSpendCard from "./PhaseSpendCard";
import CategoryCard from "./CategoryCard";
import PhaseCategoryMatrix from "./PhaseCategoryMatrix";
import SalesPlanCard from "./SalesPlanCard";
import ManagerGoalsCard from "./ManagerGoalsCard";
import DealsCard from "./DealsCard";

interface Props {
  phases: Phase[];
  team: TeamMember[];
  deals: Deal[];
  assumptions: Assumptions;
  onAssumptionsChange: (next: Assumptions) => void;
  onAddDeal: (deal: DealInput) => Promise<unknown>;
  onUpdateDeal: (id: string, patch: Partial<DealInput>) => void;
  onDeleteDeal: (id: string) => Promise<unknown>;
}

export default function FinanceTab({ phases, team, deals, assumptions, onAssumptionsChange, onAddDeal, onUpdateDeal, onDeleteDeal }: Props) {
  // apartments sold this month per manager (TeamMember id); not stored on the server yet
  const [soldBy, setSoldBy] = useState<Record<string, number>>({});

  const D = useMemo(() => financeData(phases), [phases]);
  const plan = sumBy(D, (d) => d.plan);
  const fact = sumBy(D, (d) => d.fact);
  const left = plan - fact;
  const pct = plan ? Math.round((fact / plan) * 100) : 0;
  const overrun = sumBy(allTasks(phases), (t) => Math.max((t.fact || 0) - (t.plan || 0), 0));
  const cats = categoryTotals(D);

  const managers = team.filter((m) => m.type === "staff" && m.sales);
  const be = breakEven(left, assumptions, managers, soldBy, deals);
  const salesColor = be.ok ? "var(--green)" : "var(--orange)";

  return (
    <div className="content">
      <div className="stats-row">
        <StatCard icon={<WalletIcon />} label="Плановый бюджет" value={fmtMln(plan)} sub={D.length + " фаз"} />
        <StatCard icon={<CheckCircleIcon />} label="Освоено (факт)" value={fmtMln(fact)} sub={pct + "% от плана"} />
        <StatCard icon={<PieChartIcon />} label="Остаток к освоению" value={fmtMln(left)} sub={100 - pct + "% бюджета"} />
        <StatCard
          icon={<AlertCircleIcon />}
          color={overrun > 0 ? "var(--red)" : undefined}
          label="Перерасход по задачам"
          value={fmtMln(overrun)}
          sub="факт выше плана"
        />
        <StatCard
          icon={<HomeIcon />}
          color={salesColor}
          label="Нужно продать"
          value={be.need + " кв. в месяц"}
          sub={be.ok ? "✓ цель выполнена" : `продано ${be.sold}, осталось ${be.gap}`}
          subColor={salesColor}
        />
      </div>

      <div className="split-finance">
        <PhaseSpendCard D={D} />
        <CategoryCard cats={cats} total={plan} />
      </div>

      <div className="grid-2">
        <FnCard
          icon={<TrendUpIcon />}
          title="Деньги по месяцам"
          sub="накопленно, млн ₸"
          hint="Красная линия — все расходы (стройка + постоянные), зелёная — продажи квартир. Пока зелёная выше красной — вы в плюсе. Серая пунктирная — плановые траты на стройку, синяя — фактические."
        >
          <MoneyCurve D={D} months={be.months} fixed={assumptions.fixed} price={assumptions.price} rate={assumptions.rate} cur={assumptions.cur} />
        </FnCard>
        <FnCard
          icon={<ChartIcon />}
          title="Продажи и покрытие издержек"
          sub="сколько квартир — какой % покрыт"
          hint="Каждая полоса — сколько процентов месячных издержек закроют продажи при таком количестве квартир в месяц. Зелёная линия — 100%, цель достигнута."
        >
          <CoverageChart cost={be.cost} price={assumptions.price} sold={be.sold} />
        </FnCard>
      </div>

      <PhaseCategoryMatrix D={D} cats={cats.plan} total={plan} />
      <SalesPlanCard be={be} assumptions={assumptions} onChange={onAssumptionsChange} />
      <DealsCard deals={deals} team={team} onAdd={onAddDeal} onUpdate={onUpdateDeal} onDelete={onDeleteDeal} />
      <ManagerGoalsCard
        be={be}
        managers={managers}
        deals={deals}
        soldBy={soldBy}
        onSoldChange={(memberId, n) => setSoldBy((s) => ({ ...s, [memberId]: n }))}
      />
    </div>
  );
}
