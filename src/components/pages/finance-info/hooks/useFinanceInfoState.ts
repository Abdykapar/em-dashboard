import { useCallback, useState } from "react";
import {
  Delivery, Floor, Material, Operation, Phase, Task, TeamMember,
  deliveries as initialDeliveries, hierarchy, initialTeam, materials as initialMaterials, operations as initialOperations,
} from "../data";
import { uid } from "../utils";

/**
 * Local (in-memory) state for the Finance info page. Every action here is the
 * single place to swap in an API call once backend endpoints exist.
 */
export function useFinanceInfoState() {
  const [phases, setPhases] = useState<Phase[]>(hierarchy);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [materials, setMaterials] = useState<Material[]>(initialMaterials);
  const [operations, setOperations] = useState<Operation[]>(initialOperations);
  const [deliveries, setDeliveries] = useState<Delivery[]>(initialDeliveries);

  // ── График ──
  const addPhase = useCallback((p: Omit<Phase, "id" | "floors">) => {
    const phase: Phase = { ...p, id: uid("ph_"), floors: [] };
    setPhases((list) => [...list, phase]);
    return phase;
  }, []);

  const addFloor = useCallback((phaseId: string, f: Omit<Floor, "id" | "tasks">) => {
    const floor: Floor = { ...f, id: uid("fl_"), tasks: [] };
    setPhases((list) => list.map((ph) => (ph.id === phaseId ? { ...ph, floors: [...ph.floors, floor] } : ph)));
    return floor;
  }, []);

  const addTask = useCallback((phaseId: string, floorId: string, task: Task) => {
    setPhases((list) =>
      list.map((ph) =>
        ph.id !== phaseId
          ? ph
          : { ...ph, floors: ph.floors.map((fl) => (fl.id === floorId ? { ...fl, tasks: [...fl.tasks, task] } : fl)) },
      ),
    );
  }, []);

  // ── Команда ──
  const initialsFor = useCallback(
    (name: string, exceptId?: string) => {
      const clean = name.replace(/[«»"]/g, "").trim();
      const w = clean.split(/\s+/).filter(Boolean);
      const base = (w.length > 1 ? w[0][0] + w[1][0] : clean.slice(0, 2)).toUpperCase();
      let ava = base, n = 2;
      while (team.some((t) => t.ava === ava && t.id !== exceptId)) ava = base + n++;
      return ava;
    },
    [team],
  );

  /** Creates or updates a member; returns the saved member */
  const saveMember = useCallback(
    (data: Omit<TeamMember, "id" | "ava">, id?: string) => {
      if (id) {
        const old = team.find((m) => m.id === id);
        const saved = { ...old!, ...data };
        setTeam((list) => list.map((m) => (m.id === id ? saved : m)));
        // keep task assignee labels in sync, like the design does.
        // Task objects are updated in place on purpose: Gantt stage overrides are keyed by task identity.
        if (old) {
          setPhases((list) =>
            list.map((ph) => ({
              ...ph,
              floors: ph.floors.map((fl) => ({
                ...fl,
                tasks: fl.tasks.map((t) =>
                  t.assignee === old.ava || t.assigneeName === old.name ? Object.assign(t, { assigneeName: saved.name, assigneeColor: saved.color }) : t,
                ),
              })),
            })),
          );
        }
        return saved;
      }
      const member: TeamMember = { ...data, id: uid("t_"), ava: initialsFor(data.name) };
      setTeam((list) => [...list, member]);
      return member;
    },
    [team, initialsFor],
  );

  const deleteMember = useCallback((id: string) => setTeam((list) => list.filter((m) => m.id !== id)), []);

  // ── Склад ──
  const addMaterial = useCallback((m: Omit<Material, "id">, who: string) => {
    const id = uid("m_");
    setMaterials((list) => [...list, { ...m, id }]);
    if (m.qty > 0) {
      setOperations((ops) => [{ type: "in", mat: id, qty: m.qty, unit: m.unit, whon: who, phase: m.phase, ...nowStamp() }, ...ops]);
    }
  }, []);

  /** Stock in/out; returns an error message or null */
  const addOperation = useCallback(
    (op: Omit<Operation, "unit">): string | null => {
      const mat = materials.find((m) => m.id === op.mat);
      if (!mat) return "Выберите материал";
      if (op.type === "out" && op.qty > mat.qty) return `Недостаточно на складе: ${mat.qty.toLocaleString("ru")} ${mat.unit}`;
      setMaterials((list) => list.map((m) => (m.id === op.mat ? { ...m, qty: op.type === "in" ? m.qty + op.qty : Math.max(0, m.qty - op.qty) } : m)));
      setOperations((ops) => [{ ...op, unit: mat.unit }, ...ops]);
      return null;
    },
    [materials],
  );

  const addDelivery = useCallback((d: Delivery) => {
    setDeliveries((list) => [...list, d]);
    if (d.status === "done") setMaterials((list) => list.map((m) => (m.id === d.mat ? { ...m, qty: m.qty + d.qty } : m)));
  }, []);

  return {
    phases, team, materials, operations, deliveries,
    addPhase, addFloor, addTask, saveMember, deleteMember, addMaterial, addOperation, addDelivery,
  };
}

export type FinanceInfoState = ReturnType<typeof useFinanceInfoState>;

export function nowStamp(isoDate?: string) {
  const now = new Date();
  const time = now.toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" });
  if (!isoDate) return { time, date: "сегодня" };
  const [y, m, d] = isoDate.split("-").map(Number);
  const day = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((today.getTime() - day.getTime()) / 86400000);
  return { time, date: diff === 0 ? "сегодня" : diff === 1 ? "вчера" : day.toLocaleDateString("ru", { day: "numeric", month: "short" }) };
}
