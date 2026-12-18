// Demo data for the "Finance info" page (ported from the design mock).
// Replace with API data once backend endpoints exist.

export type TaskStatus = "done" | "prog" | "delay" | "wait";

export interface Task {
  id: string;
  name: string;
  pct: number;
  status: TaskStatus;
  date: string; // deadline, e.g. "15 дек"
  dateStart?: string;
  assignee?: string;
  assigneeName?: string;
  assigneeColor?: string;
  plan: number;
  fact: number;
  // set by the task wizard
  start?: Date;
  end?: Date;
  cat?: CatBudget; // plan split by category, ₸
  catFact?: CatBudget; // actual split by category, ₸
  category?: string;
  priority?: "low" | "mid" | "high";
  description?: string;
  supplier?: string;
  payType?: string;
  dependsOn?: string;
  reminder?: string;
  workDays?: string;
  shifts?: string;
  budgetNote?: string;
  // workflow before the works start (money → materials)
  paid?: boolean;
  delivered?: boolean;
}

export interface CatBudget { p: number; m: number; t: number; o: number }

export interface Floor {
  id: string;
  name: string;
  icon: string;
  budgetPlan?: number; // ₸
  note?: string;
  tasks: Task[];
}

export interface Phase {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  budget: number; // млн ₸
  description?: string;
  dateStart?: string; // yyyy-mm-dd
  dateEnd?: string;
  floors: Floor[];
}

type SeedPhase = Omit<Phase, "floors"> & { floors: (Omit<Floor, "tasks"> & { tasks: Omit<Task, "id">[] })[] };

const seedHierarchy: SeedPhase[] = [
  { id: "ph1", name: "Фаза 1", subtitle: "Подготовка", color: "#0891b2", budget: 50, floors: [] },
  {
    id: "ph2", name: "Фаза 2", subtitle: "Строительство", color: "#1e6ef4", budget: 180,
    floors: [
      { id: "f2_1", name: "Цоколь / Фундамент", icon: "🏗", tasks: [
        { name: "Котлован", pct: 100, status: "done", date: "15 дек", assignee: "РК", assigneeName: "Рустем К.", assigneeColor: "#6b7280", plan: 12000000, fact: 13200000 },
        { name: "Арматура", pct: 72, status: "prog", date: "20 янв", assignee: "ДА", assigneeName: "Дмитрий А.", assigneeColor: "#7c3aed", plan: 9000000, fact: 7200000 },
        { name: "Заливка фундамента", pct: 40, status: "prog", date: "01 фев", assignee: "АН", assigneeName: "Аскар Н.", assigneeColor: "#0891b2", plan: 18000000, fact: 9000000 },
      ] },
      { id: "f2_2", name: "1-й этаж", icon: "🧱", tasks: [
        { name: "Кладка стен", pct: 0, status: "wait", date: "15 фев", assignee: "СО", assigneeName: "Сауле О.", assigneeColor: "#be185d", plan: 14000000, fact: 0 },
        { name: "Перекрытие", pct: 0, status: "wait", date: "01 мар", assignee: "МС", assigneeName: "Марат С.", assigneeColor: "#059669", plan: 11000000, fact: 0 },
      ] },
      { id: "f2_3", name: "2-й этаж", icon: "🧱", tasks: [
        { name: "Кладка стен", pct: 0, status: "wait", date: "20 мар", assignee: "НА", assigneeName: "Нуркелди А.", assigneeColor: "#1e6ef4", plan: 14000000, fact: 0 },
        { name: "Перекрытие", pct: 0, status: "wait", date: "05 апр", assignee: "РК", assigneeName: "Рустем К.", assigneeColor: "#6b7280", plan: 11000000, fact: 0 },
      ] },
      { id: "f2_4", name: "3-й этаж", icon: "🧱", tasks: [
        { name: "Кладка стен", pct: 0, status: "wait", date: "25 апр", assignee: "АД", assigneeName: "Айгерим Д.", assigneeColor: "#d97706", plan: 14000000, fact: 0 },
        { name: "Кровля", pct: 0, status: "wait", date: "15 май", assignee: "ДА", assigneeName: "Дмитрий А.", assigneeColor: "#7c3aed", plan: 22000000, fact: 0 },
      ] },
    ],
  },
  { id: "ph3", name: "Фаза 3", subtitle: "Отделка", color: "#6b7280", budget: 90, floors: [] },
  { id: "ph4", name: "Фаза 4", subtitle: "Сдача", color: "#d97706", budget: 165, floors: [] },
];

/** Demo structure with stable task ids. */
export const hierarchy: Phase[] = seedHierarchy.map((ph) => ({
  ...ph,
  floors: ph.floors.map((fl) => ({ ...fl, tasks: fl.tasks.map((t, i) => ({ ...t, id: `${fl.id}_t${i}` })) })),
}));

export interface TeamMember {
  id: string;
  ava: string;
  name: string;
  role: string;
  type: "staff" | "contractor";
  phone: string;
  color: string;
  sales?: boolean;
  work?: string;
  contact?: string;
  contract?: number; // млн ₸
  paid?: number; // млн ₸
}

export const initialTeam: TeamMember[] = [
  { id: "t1", ava: "НА", name: "Нуркелди А.", role: "Руководитель проекта", type: "staff", phone: "+996 555 10 01 01", color: "#1e6ef4", sales: true },
  { id: "t2", ava: "МС", name: "Марат С.", role: "Снабженец", type: "staff", phone: "+996 555 10 02 02", color: "#059669", sales: true },
  { id: "t3", ava: "АД", name: "Айгерим Д.", role: "Бухгалтер", type: "staff", phone: "+996 555 10 03 03", color: "#d97706", sales: true },
  { id: "t4", ava: "ДА", name: "Дмитрий А.", role: "Прораб", type: "staff", phone: "+996 555 10 04 04", color: "#7c3aed", sales: true },
  { id: "t5", ava: "РК", name: "Рустем К.", role: "Менеджер продаж", type: "staff", phone: "+996 555 10 05 05", color: "#6b7280", sales: true },
  { id: "t6", ava: "АН", name: "Аскар Н.", role: "Снабженец", type: "staff", phone: "+996 555 10 06 06", color: "#0891b2" },
  { id: "t7", ava: "СО", name: "Сауле О.", role: "Инженер ПТО", type: "staff", phone: "+996 555 10 07 07", color: "#be185d" },
  { id: "t8", ava: "СМ", name: "СтройМонтаж", role: "Подрядчик", type: "contractor", work: "Кладка стен", contact: "Ерлан Б.", phone: "+996 700 20 01 01", color: "#d97706", contract: 28, paid: 12 },
  { id: "t9", ava: "ЭП", name: "ЭлектроПро", role: "Подрядчик", type: "contractor", work: "Электрика", contact: "Бакыт Т.", phone: "+996 700 20 02 02", color: "#7c3aed", contract: 9, paid: 2 },
  { id: "t10", ava: "РП", name: "РоофПро", role: "Подрядчик", type: "contractor", work: "Кровля", contact: "Данияр А.", phone: "+996 700 20 03 03", color: "#0891b2", contract: 14, paid: 0 },
];

export interface Deal {
  id: string;
  amount: number;
  stage: "new" | "qualify" | "meet" | "proposal" | "won" | "lost";
  who: string;
}

// Only the fields the finance tab needs (pipeline sum, deals per manager)
export const deals: Deal[] = [
  { id: "d1", amount: 85000000, stage: "proposal", who: "НА" },
  { id: "d2", amount: 32000000, stage: "meet", who: "МС" },
  { id: "d3", amount: 12500000, stage: "qualify", who: "АД" },
  { id: "d4", amount: 220000000, stage: "won", who: "НА" },
  { id: "d5", amount: 18000000, stage: "new", who: "РК" },
  { id: "d6", amount: 55000000, stage: "new", who: "ДА" },
  { id: "d7", amount: 9800000, stage: "qualify", who: "МС" },
  { id: "d8", amount: 145000000, stage: "meet", who: "НА" },
  { id: "d9", amount: 6500000, stage: "lost", who: "АД" },
  { id: "d10", amount: 38000000, stage: "proposal", who: "РК" },
];

export interface Material {
  id: string;
  name: string;
  cat: string;
  unit: string;
  qty: number;
  norm: number;
  price: number;
  phase: string;
  supplier: string;
}

export const materials: Material[] = [
  { id: "m1", name: "Бетон М400", cat: "🪨 Бетон", unit: "м³", qty: 420, norm: 500, price: 18000, phase: "Цоколь", supplier: "ТОО «БетонСтрой»" },
  { id: "m2", name: "Бетон М200", cat: "🪨 Бетон", unit: "м³", qty: 80, norm: 150, price: 14000, phase: "1-й этаж", supplier: "ТОО «БетонСтрой»" },
  { id: "m3", name: "Арматура А500", cat: "🔩 Металл", unit: "кг", qty: 3200, norm: 12000, price: 850, phase: "1-й этаж", supplier: "ИП Ахметов" },
  { id: "m4", name: "Профлист Н60", cat: "🏗 Кровля", unit: "м²", qty: 0, norm: 450, price: 2400, phase: "Кровля", supplier: "ТОО «РоофПро»" },
  { id: "m5", name: "Кирпич М200", cat: "🧱 Кладка", unit: "шт", qty: 410, norm: 16000, price: 85, phase: "2-й этаж", supplier: "ТОО «КирпичОпт»" },
  { id: "m6", name: "Цемент ПЦ500", cat: "🪨 Бетон", unit: "мешок", qty: 178, norm: 200, price: 2800, phase: "Общий", supplier: "ТОО «ЦементТрейд»" },
  { id: "m7", name: "Кабель ВВГ 3х2.5", cat: "⚡ Электрика", unit: "м", qty: 850, norm: 1200, price: 320, phase: "2-й этаж", supplier: "ИП Сейткали" },
  { id: "m8", name: "Рубероид РКП", cat: "🏗 Кровля", unit: "рулон", qty: 24, norm: 60, price: 4500, phase: "Кровля", supplier: "ТОО «РоофПро»" },
];

export interface Operation {
  type: "in" | "out";
  mat: string;
  qty: number;
  unit: string;
  whon: string;
  phase: string;
  time: string;
  date: string;
  supplier?: string;
  comment?: string;
}

export const operations: Operation[] = [
  { type: "in", mat: "m1", qty: 120, unit: "м³", whon: "Рустем К.", phase: "Цоколь", time: "09:14", date: "сегодня" },
  { type: "out", mat: "m3", qty: 800, unit: "кг", whon: "Дмитрий А.", phase: "1-й этаж", time: "10:32", date: "сегодня" },
  { type: "in", mat: "m6", qty: 50, unit: "мешков", whon: "Аскар Н.", phase: "Общий", time: "11:05", date: "сегодня" },
  { type: "out", mat: "m5", qty: 2400, unit: "шт", whon: "Нуркелди А.", phase: "2-й этаж", time: "13:47", date: "сегодня" },
  { type: "in", mat: "m7", qty: 200, unit: "м", whon: "Марат С.", phase: "2-й этаж", time: "14:20", date: "сегодня" },
  { type: "out", mat: "m2", qty: 30, unit: "м³", whon: "Айгерим Д.", phase: "1-й этаж", time: "15:00", date: "вчера" },
  { type: "in", mat: "m8", qty: 12, unit: "рулонов", whon: "Рустем К.", phase: "Кровля", time: "08:30", date: "вчера" },
];

export interface Delivery {
  mat: string;
  qty: number;
  unit: string;
  supplier: string;
  datePlan: Date;
  status: "done" | "expect" | "transit" | "delay";
}

export const deliveries: Delivery[] = [
  { mat: "m1", qty: 200, unit: "м³", supplier: "ТОО «БетонСтрой»", datePlan: new Date(2026, 8, 20), status: "expect" },
  { mat: "m3", qty: 8800, unit: "кг", supplier: "ИП Ахметов", datePlan: new Date(2026, 8, 12), status: "delay" },
  { mat: "m5", qty: 15590, unit: "шт", supplier: "ТОО «КирпичОпт»", datePlan: new Date(2026, 9, 15), status: "expect" },
  { mat: "m4", qty: 450, unit: "м²", supplier: "ТОО «РоофПро»", datePlan: new Date(2026, 10, 10), status: "expect" },
  { mat: "m6", qty: 100, unit: "мешков", supplier: "ТОО «ЦементТрейд»", datePlan: new Date(2026, 8, 5), status: "done" },
];

export interface Need {
  name: string;
  phase: string;
  plan: string;
  came: string;
  deficit: string;
  ok: boolean | null;
}

export const needs: Need[] = [
  { name: "Бетон М400", phase: "Цоколь", plan: "500 м³", came: "420 м³", deficit: "—", ok: true },
  { name: "Арматура А500", phase: "1–2 этаж", plan: "24 000 кг", came: "8 200 кг", deficit: "−12 000 кг", ok: false },
  { name: "Кирпич М200", phase: "2–3 этаж", plan: "16 000 шт", came: "410 шт", deficit: "−15 590 шт", ok: false },
  { name: "Профлист Н60", phase: "Кровля", plan: "450 м²", came: "В пути", deficit: "В пути", ok: null },
  { name: "Цемент ПЦ500", phase: "Все этажи", plan: "200 мешков", came: "178 м.", deficit: "—", ok: true },
  { name: "Кабель ВВГ 3х2.5", phase: "2-й этаж", plan: "1 200 м", came: "850 м", deficit: "−350 м", ok: false },
];
