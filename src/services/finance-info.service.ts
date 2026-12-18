import { RequestResponse } from "@/types";
import { ObjectToQueryString } from "@/utils/helpers";
import { apiFetch } from "./http";

// Backend: api/v1/finance-info/ (construction_management.apps.finance_info).
// Money is in ₸, dates are ISO strings ("2026-09-20"); every list is per object (DataSource).

export type FiTaskStatus = "done" | "prog" | "delay" | "wait";
export type FiDeliveryStatus = "done" | "expect" | "transit" | "delay";
export type FiDealStage = "new" | "qualify" | "meet" | "proposal" | "won" | "lost";

export interface FiMemberShort {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export interface FiTeamMember extends FiMemberShort {
  data_source: string;
  user: string | null;
  role: string;
  type: "staff" | "contractor";
  phone: string;
  sales: boolean;
  work: string;
  contact: string;
  contract_amount: number | null;
  paid_amount: number | null;
}

export interface FiPhase {
  id: string;
  data_source: string;
  name: string;
  subtitle: string;
  color: string;
  budget: number;
  description: string;
  date_start: string | null;
  date_end: string | null;
  order: number;
}

export interface FiFloor {
  id: string;
  phase: string;
  name: string;
  icon: string;
  budget_plan: number | null;
  note: string;
  order: number;
}

/** Writable task fields. */
export interface FiTaskInput {
  floor: string;
  name: string;
  pct: number;
  status: FiTaskStatus;
  priority: "low" | "mid" | "high";
  category: string;
  description: string;
  assignee: string | null;
  date_start: string | null;
  date_end: string | null;
  plan_people: number;
  plan_materials: number;
  plan_equipment: number;
  plan_other: number;
  fact_people: number;
  fact_materials: number;
  fact_equipment: number;
  fact_other: number;
  supplier: string;
  pay_type: string;
  budget_note: string;
  depends_on: string | null;
  reminder: string;
  work_days: string;
  shifts: string;
  paid: boolean;
  delivered: boolean;
}

export interface FiTask extends FiTaskInput {
  id: string;
  phase: string;
  plan: number;
  fact: number;
  assignee_info: FiMemberShort | null;
}

export interface FiStructurePhase extends Omit<FiPhase, "data_source"> {
  floors: (Omit<FiFloor, "phase"> & { tasks: FiTask[] })[];
}

export interface FiMaterial {
  id: string;
  data_source: string;
  name: string;
  category: string;
  unit: string;
  qty: number;
  norm: number;
  price: number;
  phase: string;
  supplier: string;
}

export interface FiOperationInput {
  material: string;
  type: "in" | "out";
  qty: number;
  performed_by?: string | null;
  phase?: string;
  supplier?: string;
  comment?: string;
  occurred_at?: string;
}

export interface FiOperation extends Required<Omit<FiOperationInput, "performed_by">> {
  id: string;
  performed_by: string | null;
  performed_by_name: string | null;
  material_name: string;
  unit: string;
  delivery: string | null;
}

export interface FiDeliveryInput {
  material: string;
  qty: number;
  supplier: string;
  date_plan: string;
  status: FiDeliveryStatus;
}

export interface FiDelivery extends FiDeliveryInput {
  id: string;
  material_name: string;
  unit: string;
}

export interface FiNeed {
  material_id: string;
  name: string;
  phase: string;
  unit: string;
  norm: number;
  received: number;
  in_transit: number;
  deficit: number;
  /** true: enough, null: covered by deliveries on the way, false: shortage */
  ok: boolean | null;
}

export interface FiDeal {
  id: string;
  data_source: string;
  manager: string | null;
  client_name: string;
  phone: string;
  amount: number;
  stage: FiDealStage;
  description: string;
  is_open: boolean;
}

export interface FiSettings {
  months_to_handover: number;
  fixed_costs_monthly: number;
  apartment_price: number;
  current_month: number;
  planned_sales_per_month: number;
  updated: string | null;
}

const BASE = "finance-info";
/** One page is enough for an object's lists (backend PAGE_SIZE is 100); ask for more to be safe. */
const LIST_LIMIT = 1000;

const json = (method: string, body: unknown) => ({ method, body: JSON.stringify(body) });

const list = <T>(resource: string, dataSource: string, params: object = {}) =>
  apiFetch<RequestResponse<T>>(
    `${BASE}/${resource}/${ObjectToQueryString({ data_source: dataSource, limit: LIST_LIMIT, ...params })}`,
  ).then((res) => res.results);

const create = <T>(resource: string, body: unknown) => apiFetch<T>(`${BASE}/${resource}/create/`, json("POST", body));
const update = <T>(resource: string, id: string, body: unknown) => apiFetch<T>(`${BASE}/${resource}/${id}/update/`, json("PATCH", body));
const remove = (resource: string, id: string) => apiFetch<void>(`${BASE}/${resource}/${id}/delete/`, { method: "DELETE" });

// ── One object at once ──
export const fiStructure = (dataSource: string) => apiFetch<FiStructurePhase[]>(`${BASE}/objects/${dataSource}/structure/`);
export const fiNeeds = (dataSource: string) => apiFetch<FiNeed[]>(`${BASE}/objects/${dataSource}/needs/`);
export const fiSettings = (dataSource: string) => apiFetch<FiSettings>(`${BASE}/objects/${dataSource}/settings/`);
export const fiSaveSettings = (dataSource: string, body: Partial<FiSettings>) =>
  apiFetch<FiSettings>(`${BASE}/objects/${dataSource}/settings/`, json("PATCH", body));

// ── Команда ──
export const fiTeam = (dataSource: string) => list<FiTeamMember>("team", dataSource);
export const fiCreateMember = (body: Partial<FiTeamMember>) => create<FiTeamMember>("team", body);
export const fiUpdateMember = (id: string, body: Partial<FiTeamMember>) => update<FiTeamMember>("team", id, body);
export const fiDeleteMember = (id: string) => remove("team", id);

// ── График ──
export const fiCreatePhase = (body: Partial<FiPhase>) => create<FiPhase>("phases", body);
export const fiCreateFloor = (body: Partial<FiFloor>) => create<FiFloor>("floors", body);
export const fiDeleteFloor = (id: string) => remove("floors", id);
export const fiCreateTask = (body: Partial<FiTaskInput>) => create<FiTask>("tasks", body);
export const fiUpdateTask = (id: string, body: Partial<FiTaskInput>) => update<FiTask>("tasks", id, body);
export const fiDeleteTask = (id: string) => remove("tasks", id);

// ── Склад ──
export const fiMaterials = (dataSource: string) => list<FiMaterial>("materials", dataSource);
export const fiCreateMaterial = (body: Partial<FiMaterial> & { performed_by?: string | null }) => create<FiMaterial>("materials", body);
export const fiOperations = (dataSource: string) => list<FiOperation>("operations", dataSource);
export const fiCreateOperation = (body: FiOperationInput) => create<FiOperation>("operations", body);
export const fiDeliveries = (dataSource: string) => list<FiDelivery>("deliveries", dataSource);
export const fiCreateDelivery = (body: FiDeliveryInput) => create<FiDelivery>("deliveries", body);

// ── Финансы ──
export type FiDealInput = Pick<FiDeal, "manager" | "client_name" | "phone" | "amount" | "stage" | "description">;
export const fiDeals = (dataSource: string) => list<FiDeal>("deals", dataSource);
export const fiCreateDeal = (body: Partial<FiDealInput> & { data_source: string }) => create<FiDeal>("deals", body);
export const fiUpdateDeal = (id: string, body: Partial<FiDealInput>) => update<FiDeal>("deals", id, body);
export const fiDeleteDeal = (id: string) => remove("deals", id);
