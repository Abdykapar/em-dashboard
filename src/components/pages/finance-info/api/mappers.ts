import type {
  FiDeal,
  FiDealInput,
  FiDelivery,
  FiDeliveryInput,
  FiMaterial,
  FiNeed,
  FiOperation,
  FiOperationInput,
  FiPhase,
  FiFloor,
  FiSettings,
  FiStructurePhase,
  FiTask,
  FiTaskInput,
  FiTeamMember,
} from "@/services/finance-info.service";
import type { Deal, DealInput, Delivery, DeliveryInput, Floor, Material, Need, Operation, OperationInput, Phase, Task, TeamMember } from "../data";
import type { Assumptions } from "../finance/calc";
import { fmtShort, isoToday, parseIso, toIso } from "../utils";

// The UI keeps phase budgets, contracts and the finance assumptions in millions of ₸; the API uses ₸.
const MLN = 1e6;
const fromMln = (v: number) => Math.round(v * MLN);
const toMln = (v: number) => v / MLN;

const orUndefined = (v: string | null | undefined) => v || undefined;

// ── API → UI ──

export function taskFromApi(t: FiTask): Task {
  const start = t.date_start ? parseIso(t.date_start) ?? undefined : undefined;
  const end = t.date_end ? parseIso(t.date_end) ?? undefined : undefined;
  return {
    id: t.id,
    name: t.name,
    pct: t.pct,
    status: t.status,
    date: end ? fmtShort(end) : "—",
    dateStart: start ? fmtShort(start) : undefined,
    start,
    end,
    assignee: t.assignee ?? undefined,
    assigneeName: t.assignee_info?.name,
    assigneeColor: t.assignee_info?.color,
    plan: t.plan,
    fact: t.fact,
    cat: { p: t.plan_people, m: t.plan_materials, t: t.plan_equipment, o: t.plan_other },
    catFact: { p: t.fact_people, m: t.fact_materials, t: t.fact_equipment, o: t.fact_other },
    category: orUndefined(t.category),
    priority: t.priority,
    description: orUndefined(t.description),
    supplier: orUndefined(t.supplier),
    payType: orUndefined(t.pay_type),
    budgetNote: orUndefined(t.budget_note),
    dependsOn: t.depends_on ?? undefined,
    reminder: orUndefined(t.reminder),
    workDays: orUndefined(t.work_days),
    shifts: orUndefined(t.shifts),
    paid: t.paid,
    delivered: t.delivered,
  };
}

export const structureFromApi = (phases: FiStructurePhase[]): Phase[] =>
  phases.map((p) => ({
    id: p.id,
    name: p.name,
    subtitle: p.subtitle,
    color: p.color,
    budget: toMln(p.budget),
    description: orUndefined(p.description),
    dateStart: p.date_start ?? undefined,
    dateEnd: p.date_end ?? undefined,
    floors: p.floors.map((f) => ({
      id: f.id,
      name: f.name,
      icon: f.icon,
      budgetPlan: f.budget_plan ?? undefined,
      note: orUndefined(f.note),
      tasks: f.tasks.map(taskFromApi),
    })),
  }));

export const memberFromApi = (m: FiTeamMember): TeamMember => ({
  id: m.id,
  ava: m.initials,
  name: m.name,
  role: m.role,
  type: m.type,
  phone: m.phone,
  color: m.color,
  sales: m.sales,
  work: orUndefined(m.work),
  contact: orUndefined(m.contact),
  contract: m.contract_amount != null ? toMln(m.contract_amount) : undefined,
  paid: m.paid_amount != null ? toMln(m.paid_amount) : undefined,
});

export const materialFromApi = (m: FiMaterial): Material => ({
  id: m.id,
  name: m.name,
  cat: m.category,
  unit: m.unit,
  qty: m.qty,
  norm: m.norm,
  price: m.price,
  phase: m.phase,
  supplier: m.supplier,
});

/** "сегодня" / "вчера" / "5 дек." plus "14:05". */
export function stampOf(at: Date) {
  const time = at.toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" });
  const day = new Date(at.getFullYear(), at.getMonth(), at.getDate());
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((today.getTime() - day.getTime()) / 86400000);
  const date = diff === 0 ? "сегодня" : diff === 1 ? "вчера" : day.toLocaleDateString("ru", { day: "numeric", month: "short" });
  return { time, date };
}

export const operationFromApi = (o: FiOperation): Operation => ({
  id: o.id,
  type: o.type,
  mat: o.material,
  qty: o.qty,
  unit: o.unit,
  whon: o.performed_by_name || "—",
  phase: o.phase,
  supplier: orUndefined(o.supplier),
  comment: orUndefined(o.comment),
  ...stampOf(new Date(o.occurred_at)),
});

export const deliveryFromApi = (d: FiDelivery): Delivery => ({
  id: d.id,
  mat: d.material,
  qty: d.qty,
  unit: d.unit,
  supplier: d.supplier,
  datePlan: parseIso(d.date_plan) ?? new Date(d.date_plan),
  status: d.status,
});

export const needFromApi = (n: FiNeed): Need => ({
  materialId: n.material_id,
  name: n.name,
  phase: n.phase,
  unit: n.unit,
  norm: n.norm,
  received: n.received,
  inTransit: n.in_transit,
  deficit: n.deficit,
  ok: n.ok,
});

export const dealFromApi = (d: FiDeal): Deal => ({
  id: d.id,
  clientName: d.client_name,
  phone: d.phone,
  amount: d.amount,
  stage: d.stage,
  manager: d.manager,
  description: d.description,
});

export const assumptionsFromApi = (s: FiSettings): Assumptions => ({
  months: s.months_to_handover,
  fixed: toMln(s.fixed_costs_monthly),
  price: toMln(s.apartment_price),
  cur: s.current_month,
  rate: s.planned_sales_per_month,
});

// ── UI → API ──

export const phaseToApi = (dataSource: string, p: Omit<Phase, "id" | "floors">): Partial<FiPhase> => ({
  data_source: dataSource,
  name: p.name,
  subtitle: p.subtitle,
  color: p.color,
  budget: fromMln(p.budget || 0),
  description: p.description ?? "",
  date_start: p.dateStart || null,
  date_end: p.dateEnd || null,
});

export const floorToApi = (phaseId: string, f: Omit<Floor, "id" | "tasks">): Partial<FiFloor> => ({
  phase: phaseId,
  name: f.name,
  icon: f.icon,
  budget_plan: f.budgetPlan ?? null,
  note: f.note ?? "",
});

/** Only the fields present in `t` are sent, so it serves both full saves and small patches. */
export function taskToApi(t: Partial<Task>): Partial<FiTaskInput> {
  const out: Partial<FiTaskInput> = {};
  const has = (key: keyof Task) => key in t;
  if (has("name")) out.name = t.name;
  if (has("pct")) out.pct = Math.min(100, Math.max(0, Math.round(t.pct ?? 0)));
  if (has("status")) out.status = t.status;
  if (has("priority")) out.priority = t.priority ?? "mid";
  if (has("category")) out.category = t.category ?? "";
  if (has("description")) out.description = t.description ?? "";
  if (has("assignee")) out.assignee = t.assignee || null;
  if (has("start")) out.date_start = t.start ? toIso(t.start) : null;
  if (has("end")) out.date_end = t.end ? toIso(t.end) : null;
  if (has("cat")) {
    out.plan_people = t.cat?.p ?? 0;
    out.plan_materials = t.cat?.m ?? 0;
    out.plan_equipment = t.cat?.t ?? 0;
    out.plan_other = t.cat?.o ?? 0;
  }
  if (has("catFact")) {
    out.fact_people = t.catFact?.p ?? 0;
    out.fact_materials = t.catFact?.m ?? 0;
    out.fact_equipment = t.catFact?.t ?? 0;
    out.fact_other = t.catFact?.o ?? 0;
  }
  if (has("supplier")) out.supplier = t.supplier ?? "";
  if (has("payType")) out.pay_type = t.payType ?? "";
  if (has("budgetNote")) out.budget_note = t.budgetNote ?? "";
  if (has("dependsOn")) out.depends_on = t.dependsOn || null;
  if (has("reminder")) out.reminder = t.reminder ?? "";
  if (has("workDays")) out.work_days = t.workDays ?? "";
  if (has("shifts")) out.shifts = t.shifts ?? "";
  if (has("paid")) out.paid = !!t.paid;
  if (has("delivered")) out.delivered = !!t.delivered;
  return out;
}

export const memberToApi = (m: Omit<TeamMember, "id" | "ava">): Partial<FiTeamMember> => ({
  name: m.name,
  role: m.role,
  type: m.type,
  phone: m.phone,
  color: m.color,
  sales: !!m.sales,
  work: m.work ?? "",
  contact: m.contact ?? "",
  contract_amount: m.contract != null ? fromMln(m.contract) : null,
  paid_amount: m.paid != null ? fromMln(m.paid) : null,
});

export const materialToApi = (dataSource: string, m: Omit<Material, "id">, performedBy?: string) => ({
  data_source: dataSource,
  name: m.name,
  category: m.cat,
  unit: m.unit,
  qty: m.qty,
  norm: m.norm,
  price: m.price,
  phase: m.phase,
  supplier: m.supplier,
  performed_by: performedBy ?? null,
});

/** Today's operations keep the current time; earlier days are stored at noon of that day. */
const occurredAt = (day: string) => {
  if (day === isoToday()) return new Date().toISOString();
  const date = parseIso(day) ?? new Date();
  date.setHours(12, 0, 0, 0);
  return date.toISOString();
};

export const operationToApi = (op: OperationInput): FiOperationInput => ({
  material: op.mat,
  type: op.type,
  qty: op.qty,
  performed_by: op.performedBy || null,
  phase: op.phase,
  supplier: op.supplier ?? "",
  comment: op.comment ?? "",
  occurred_at: occurredAt(op.day),
});

export const deliveryToApi = (d: DeliveryInput): FiDeliveryInput => ({
  material: d.mat,
  qty: d.qty,
  supplier: d.supplier,
  date_plan: toIso(d.datePlan),
  status: d.status,
});

/** Only the fields present in `d` are sent. */
export function dealToApi(d: Partial<DealInput>): Partial<FiDealInput> {
  const out: Partial<FiDealInput> = {};
  if ("clientName" in d) out.client_name = d.clientName ?? "";
  if ("phone" in d) out.phone = d.phone ?? "";
  if ("amount" in d) out.amount = Math.round(d.amount ?? 0);
  if ("stage" in d) out.stage = d.stage;
  if ("manager" in d) out.manager = d.manager || null;
  if ("description" in d) out.description = d.description ?? "";
  return out;
}

export const assumptionsToApi = (a: Assumptions): Partial<FiSettings> => ({
  months_to_handover: Math.max(1, Math.round(a.months)),
  fixed_costs_monthly: fromMln(a.fixed),
  apartment_price: fromMln(a.price),
  current_month: Math.round(a.cur),
  planned_sales_per_month: Math.round(a.rate),
});
