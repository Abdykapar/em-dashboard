// Types of the "Finance info" page. Data comes from the backend (services/finance-info.service.ts)
// and is converted to these shapes in api/mappers.ts.

export type TaskStatus = "done" | "prog" | "delay" | "wait";

export interface Task {
  id: string;
  name: string;
  pct: number;
  status: TaskStatus;
  date: string; // deadline label, e.g. "15 дек"
  dateStart?: string;
  /** TeamMember id */
  assignee?: string;
  assigneeName?: string;
  assigneeColor?: string;
  plan: number;
  fact: number;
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

export interface TeamMember {
  id: string;
  /** initials shown in avatars */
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

export type DealStage = "new" | "qualify" | "meet" | "proposal" | "won" | "lost";

export interface Deal {
  id: string;
  clientName: string;
  phone: string;
  amount: number; // ₸
  stage: DealStage;
  /** TeamMember id of the sales manager */
  manager: string | null;
  description: string;
}

export type DealInput = Omit<Deal, "id">;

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

export interface Operation {
  id: string;
  type: "in" | "out";
  mat: string;
  qty: number;
  unit: string;
  /** who did it, for display */
  whon: string;
  phase: string;
  time: string;
  date: string; // "сегодня", "вчера" or "5 дек."
  supplier?: string;
  comment?: string;
}

/** What the stock-in / stock-out form sends. */
export interface OperationInput {
  type: "in" | "out";
  mat: string;
  qty: number;
  /** TeamMember id */
  performedBy?: string;
  phase: string;
  /** yyyy-mm-dd */
  day: string;
  supplier?: string;
  comment?: string;
}

export interface Delivery {
  id: string;
  mat: string;
  qty: number;
  unit: string;
  supplier: string;
  datePlan: Date;
  status: "done" | "expect" | "transit" | "delay";
}

export type DeliveryInput = Omit<Delivery, "id">;

export interface Need {
  materialId: string;
  name: string;
  phase: string;
  unit: string;
  norm: number;
  received: number;
  inTransit: number;
  deficit: number;
  /** true: enough, null: covered by deliveries on the way, false: shortage */
  ok: boolean | null;
}
