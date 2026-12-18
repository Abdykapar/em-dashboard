import { CatBudget, Phase, Task, TaskStatus, TeamMember } from "../../data";
import { TaskRange, daysBetween, fmtNum, fmtShort, parseIso, toIso } from "../../utils";
import { num } from "../fields";
import { BUDGET_ROWS, CATEGORIES, PAY_TYPES, Priority, REMINDERS, SHIFTS, WORK_DAYS } from "./options";

/** Raw budget inputs per category (as typed). */
export type Money = Record<keyof CatBudget, string>;

/** Everything the wizard edits, as raw form values. */
export interface TaskDraft {
  // step 1 — basics
  name: string;
  phaseId: string;
  floorId: string;
  category: string;
  priority: Priority;
  status: TaskStatus;
  description: string;
  assignee: string; // TeamMember.ava
  // step 2 — budget
  plan: Money;
  fact: Money;
  payType: string;
  supplier: string;
  budgetNote: string;
  // step 3 — schedule (yyyy-mm-dd)
  start: string;
  end: string;
  dependsOn: string;
  reminder: string;
  workDays: string;
  shifts: string;
}

export type SetDraftField = <K extends keyof TaskDraft>(key: K, value: TaskDraft[K]) => void;

const EMPTY_MONEY: Money = { p: "", m: "", t: "", o: "" };

export const initialDraft = (phaseId?: string | null, floorId?: string | null): TaskDraft => ({
  name: "",
  phaseId: phaseId || "",
  floorId: floorId || "",
  category: "",
  priority: "mid",
  status: "wait",
  description: "",
  assignee: "",
  plan: EMPTY_MONEY,
  fact: EMPTY_MONEY,
  payType: PAY_TYPES[1],
  supplier: "",
  budgetNote: "",
  start: "",
  end: "",
  dependsOn: "",
  reminder: REMINDERS[1],
  workDays: WORK_DAYS[1],
  shifts: SHIFTS[0],
});

/** Draft for editing an existing task. Tasks without a category split keep their totals under "Прочее". */
export function taskToDraft(task: Task, phaseId: string, floorId: string, range?: TaskRange): TaskDraft {
  const money = (split: CatBudget | undefined, total: number): Money => {
    if (!split) return { ...EMPTY_MONEY, o: total ? String(total) : "" };
    const m = { ...EMPTY_MONEY };
    BUDGET_ROWS.forEach((r) => (m[r.k] = split[r.k] ? String(split[r.k]) : ""));
    return m;
  };
  return {
    ...initialDraft(phaseId, floorId),
    name: task.name,
    category: CATEGORIES.find((c) => c.label === task.category)?.id ?? "",
    priority: task.priority ?? "mid",
    status: task.status,
    description: task.description ?? "",
    assignee: task.assignee ?? "",
    plan: money(task.cat, task.plan),
    fact: money(task.catFact, task.fact),
    payType: task.payType ?? PAY_TYPES[1],
    supplier: task.supplier ?? "",
    budgetNote: task.budgetNote ?? "",
    start: range ? toIso(range.start) : "",
    end: range ? toIso(range.end) : "",
    dependsOn: task.dependsOn ?? "",
    reminder: task.reminder ?? REMINDERS[1],
    workDays: task.workDays ?? WORK_DAYS[1],
    shifts: task.shifts ?? SHIFTS[0],
  };
}

const toBudget = (m: Money): CatBudget => ({ p: num(m.p), m: num(m.m), t: num(m.t), o: num(m.o) });
const budgetTotal = (b: CatBudget) => b.p + b.m + b.t + b.o;

export const fmtTg = (v: number) => fmtNum(v) + " ₸";

/** Values derived from the draft that several steps display. */
export function describeDraft(draft: TaskDraft, phases: Phase[], team: TeamMember[]) {
  const phase = phases.find((p) => p.id === draft.phaseId);
  const plan = toBudget(draft.plan);
  const fact = toBudget(draft.fact);
  const startDate = draft.start ? parseIso(draft.start) : null;
  const endDate = draft.end ? parseIso(draft.end) : null;

  return {
    phase,
    floor: phase?.floors.find((f) => f.id === draft.floorId),
    member: team.find((m) => m.ava === draft.assignee),
    categoryLabel: CATEGORIES.find((c) => c.id === draft.category)?.label,
    plan,
    fact,
    planTotal: budgetTotal(plan),
    factTotal: budgetTotal(fact),
    startDate,
    endDate,
    days: startDate && endDate ? daysBetween(startDate, endDate) : null,
  };
}
export type DraftInfo = ReturnType<typeof describeDraft>;

/** Field errors per step (empty string = valid). Steps 2 and 4 have no required fields. */
export function validateDraft(draft: TaskDraft, info: DraftInfo): Record<string, string>[] {
  const { phase, days } = info;
  return [
    {
      name: !draft.name.trim() ? "Введите название задачи" : "",
      phase: !draft.phaseId ? "Выберите фазу" : "",
      floor: !draft.floorId ? (phase && !phase.floors.length ? "В этой фазе ещё нет этажей — сначала добавьте этаж" : "Выберите этаж / зону") : "",
      category: !draft.category ? "Выберите категорию" : "",
    },
    {},
    {
      start: !draft.start ? "Укажите дату начала" : "",
      end: !draft.end ? "Укажите дату окончания" : days !== null && days < 0 ? "Окончание раньше начала" : "",
    },
    {},
  ];
}

/** Builds the task to save; `original` keeps progress and workflow flags when editing. */
export function draftToTask(draft: TaskDraft, info: DraftInfo, original?: Task): Omit<Task, "id"> {
  const { member, startDate, endDate } = info;
  const optional = (v: string) => v.trim() || undefined;
  return {
    paid: original?.paid,
    delivered: original?.delivered,
    name: draft.name.trim(),
    pct: draft.status === "done" ? 100 : original && original.status !== "done" ? original.pct : 0,
    status: draft.status,
    date: endDate ? fmtShort(endDate) : "—",
    dateStart: startDate ? fmtShort(startDate) : undefined,
    start: startDate || undefined,
    end: endDate || undefined,
    assignee: member?.ava,
    assigneeName: member?.name,
    assigneeColor: member?.color,
    plan: info.planTotal,
    fact: info.factTotal,
    cat: info.plan,
    catFact: info.fact,
    category: info.categoryLabel,
    priority: draft.priority,
    description: optional(draft.description),
    supplier: optional(draft.supplier),
    payType: draft.payType,
    budgetNote: optional(draft.budgetNote),
    dependsOn: draft.dependsOn || undefined,
    reminder: draft.reminder,
    workDays: draft.workDays,
    shifts: draft.shifts,
  };
}
