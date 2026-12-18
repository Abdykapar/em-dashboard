import { Deal, TeamMember } from "../data";
import { CatKey, FN_CATS } from "../constants";
import { PhaseFinance, sumBy } from "../utils";

/** User-editable inputs of the sales plan. */
export interface Assumptions {
  months: number; // months until the building is handed over
  fixed: number; // fixed costs, млн ₸ / month
  price: number; // average apartment price, млн ₸
  cur: number; // current construction month
  rate: number; // planned sales, apartments / month
}

export const DEFAULT_ASSUMPTIONS: Assumptions = { months: 14, fixed: 18, price: 42, cur: 3, rate: 2 };

export const ASSUMPTION_INPUTS: { key: keyof Assumptions; label: string }[] = [
  { key: "months", label: "Месяцев до сдачи объекта" },
  { key: "fixed", label: "Постоянные издержки в месяц, млн ₸ (офис, ИТР, охрана, кредит)" },
  { key: "price", label: "Средняя цена квартиры, млн ₸" },
  { key: "cur", label: "Сейчас идёт месяц стройки №" },
  { key: "rate", label: "Планируем продавать квартир в месяц" },
];

export const isOpenDeal = (d: Deal) => d.stage !== "won" && d.stage !== "lost";

/** Plan / actual totals per budget category across all phases. */
export function categoryTotals(D: PhaseFinance[]) {
  const plan = {} as Record<CatKey, number>;
  const fact = {} as Record<CatKey, number>;
  FN_CATS.forEach((c) => {
    plan[c.k] = sumBy(D, (d) => d.cat[c.k]);
    fact[c.k] = sumBy(D, (d) => d.cf[c.k]);
  });
  return { plan, fact };
}
export type CategoryTotals = ReturnType<typeof categoryTotals>;

/**
 * How many apartments must be sold each month so sales cover the remaining
 * construction spend (spread over the months left) plus fixed costs.
 */
/** `soldBy`: apartments sold this month per manager (TeamMember id). */
export function breakEven(left: number, a: Assumptions, managers: TeamMember[], soldBy: Record<string, number>, deals: Deal[]) {
  const months = Math.max(a.months, 1);
  const burn = left / months;
  const fixed = a.fixed * 1e6;
  const cost = burn + fixed;
  const price = a.price * 1e6;
  const exact = price ? cost / price : 0;
  const need = price ? Math.ceil(cost / price) : 0;
  const sold = sumBy(managers, (m) => soldBy[m.id] || 0);
  const gap = Math.max(need - sold, 0);
  const managerCount = managers.length || 1;

  return {
    months,
    burn,
    fixed,
    cost,
    price,
    need,
    sold,
    gap,
    ok: gap === 0,
    pipeline: sumBy(deals.filter(isOpenDeal), (d) => d.amount),
    /** each manager's monthly revenue target, ₸ */
    shareMoney: cost / managerCount,
    /** each manager's monthly target, apartments (fractional) */
    shareApts: exact / managerCount,
    /** one sale every N days across the team */
    daysPerSale: need ? Math.round(30 / Math.max(exact, 0.01)) : 0,
  };
}
export type BreakEven = ReturnType<typeof breakEven>;
