import { DealStage, Delivery, TaskStatus } from "./data";

export const MONTHS = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
export const MONTHS_SHORT = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

/** Colour family; maps to the `.tone-*` classes in the page styles. */
export type Tone = "green" | "blue" | "orange" | "red" | "purple" | "muted";

interface TaskStatusView {
  title: string;
  tone: Tone;
  /** text / progress colour in tables and the tree */
  color: string;
  /** Gantt bar fill and border */
  bar: string;
  /** Gantt bar background */
  barBg: string;
  /** calendar event dot */
  dot: string;
}

export const TASK_STATUS: Record<TaskStatus, TaskStatusView> = {
  done: { title: "Завершён", tone: "green", color: "var(--green)", bar: "var(--green)", barBg: "var(--green-light)", dot: "var(--green)" },
  prog: { title: "В работе", tone: "blue", color: "var(--blue)", bar: "var(--blue)", barBg: "var(--blue-light)", dot: "var(--blue)" },
  delay: { title: "Задержка", tone: "red", color: "var(--orange)", bar: "var(--red)", barBg: "var(--red-light)", dot: "var(--red)" },
  wait: { title: "Ожидание", tone: "muted", color: "var(--muted)", bar: "var(--muted)", barBg: "var(--line)", dot: "var(--track-strong)" },
};

export const DELIVERY_STATUS: Record<Delivery["status"], string> = {
  done: "Доставлено",
  expect: "Ожидается",
  transit: "В пути",
  delay: "Задержка",
};

/** Budget categories (keys match CatBudget). */
export const FN_CATS = [
  { k: "p", n: "Люди", ico: "👷", c: "#1e6ef4" },
  { k: "m", n: "Материалы", ico: "📦", c: "#16a34a" },
  { k: "t", n: "Техника", ico: "🚜", c: "#d97706" },
  { k: "o", n: "Прочее", ico: "📌", c: "#7c3aed" },
] as const;
export type CatKey = (typeof FN_CATS)[number]["k"];

/** Sales funnel stages in their order; won / lost close a deal. */
export const DEAL_STAGES: { k: DealStage; title: string; tone: Tone }[] = [
  { k: "new", title: "Новая", tone: "muted" },
  { k: "qualify", title: "Квалификация", tone: "blue" },
  { k: "meet", title: "Встреча", tone: "purple" },
  { k: "proposal", title: "Предложение", tone: "orange" },
  { k: "won", title: "Выиграна", tone: "green" },
  { k: "lost", title: "Проиграна", tone: "red" },
];
