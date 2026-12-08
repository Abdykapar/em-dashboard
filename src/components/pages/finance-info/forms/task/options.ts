import { CatBudget, TaskStatus } from "../../data";
import { FN_CATS } from "../../constants";

export const STEPS = ["Основное", "Бюджет", "График", "Проверка"];

export const CATEGORIES = [
  { id: "stage", label: "Тех. этап", ico: "⚙️", c: "#dc2626" },
  { id: "materials", label: "Материалы", ico: "📦", c: "#16a34a" },
  { id: "people", label: "Люди", ico: "👷", c: "#1e6ef4" },
  { id: "machinery", label: "Техника", ico: "🚜", c: "#d97706" },
  { id: "rent", label: "Аренда", ico: "🏢", c: "#7c3aed" },
  { id: "finance", label: "Финансы", ico: "💳", c: "#0891b2" },
];

export const PRIORITIES = [
  { id: "low", label: "Низкий" },
  { id: "mid", label: "Средний" },
  { id: "high", label: "Высокий" },
] as const;
export type Priority = (typeof PRIORITIES)[number]["id"];

export const STATUS_OPTIONS: [TaskStatus, string][] = [["wait", "Ожидание"], ["prog", "В работе"], ["done", "Завершён"], ["delay", "Задержка"]];

const BUDGET_HINTS: Record<keyof CatBudget, string> = {
  p: "Зарплата, бригады",
  m: "Сырьё, комплектующие",
  t: "Аренда, эксплуатация",
  o: "Накладные, разное",
};
/** Budget categories with a short explanation for the budget step. */
export const BUDGET_ROWS = FN_CATS.map((c) => ({ ...c, sub: BUDGET_HINTS[c.k] }));

export const PAY_TYPES = ["100% предоплата", "50% аванс / 50% по завершении", "Поэтапная оплата", "Постоплата"];
export const REMINDERS = ["За 1 день до срока", "За 3 дня до срока", "За 7 дней до срока", "Без напоминания"];
export const WORK_DAYS = ["Пн–Пт (5 дней)", "Пн–Сб (6 дней)", "Все 7 дней"];
export const SHIFTS = ["1 смена (8 ч)", "2 смены (16 ч)", "3 смены (24 ч)"];
