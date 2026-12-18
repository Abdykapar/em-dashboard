import { useCallback } from "react";
import { Delivery, Floor, Material, Operation, Phase, Task, TeamMember } from "../data";
import { fmtNum, uid } from "../utils";
import { ProjectData, useFinanceInfoStore } from "./FinanceInfoStore";

type Updater<T> = T | ((prev: T) => T);

/** Maps every task of the structure; untouched branches keep their identity. */
const mapTasks = (phases: Phase[], fn: (t: Task) => Task) =>
  phases.map((ph) => ({ ...ph, floors: ph.floors.map((fl) => ({ ...fl, tasks: fl.tasks.map(fn) })) }));

/**
 * Data and actions of one object. Every action here is the single place to
 * swap in an API call once backend endpoints exist.
 */
export function useFinanceInfoState(objectId: string) {
  const { projectOf, updateProject } = useFinanceInfoStore();
  const { phases, team, materials, operations, deliveries } = projectOf(objectId);

  /** useState-style setter for one field of this object's data */
  const setter = useCallback(
    <K extends keyof ProjectData>(key: K) =>
      (value: Updater<ProjectData[K]>) =>
        updateProject(objectId, (p) => ({ ...p, [key]: typeof value === "function" ? (value as (prev: ProjectData[K]) => ProjectData[K])(p[key]) : value })),
    [objectId, updateProject],
  );
  const setPhases = setter("phases");
  const setTeam = setter("team");
  const setMaterials = setter("materials");
  const setOperations = setter("operations");
  const setDeliveries = setter("deliveries");

  // ── Структура ──
  const addPhase = (p: Omit<Phase, "id" | "floors">) => {
    const phase: Phase = { ...p, id: uid("ph_"), floors: [] };
    setPhases((list) => [...list, phase]);
    return phase;
  };

  const addFloor = (phaseId: string, f: Omit<Floor, "id" | "tasks">) => {
    const floor: Floor = { ...f, id: uid("fl_"), tasks: [] };
    setPhases((list) => list.map((ph) => (ph.id === phaseId ? { ...ph, floors: [...ph.floors, floor] } : ph)));
    return floor;
  };

  const deleteFloor = (floorId: string) =>
    setPhases((list) => list.map((ph) => ({ ...ph, floors: ph.floors.filter((fl) => fl.id !== floorId) })));

  const addTask = (phaseId: string, floorId: string, task: Omit<Task, "id">) =>
    setPhases((list) =>
      list.map((ph) =>
        ph.id !== phaseId
          ? ph
          : { ...ph, floors: ph.floors.map((fl) => (fl.id === floorId ? { ...fl, tasks: [...fl.tasks, { ...task, id: uid("tk_") }] } : fl)) },
      ),
    );

  const updateTask = (taskId: string, patch: Partial<Task>) =>
    setPhases((list) => mapTasks(list, (t) => (t.id === taskId ? { ...t, ...patch } : t)));

  /** Replaces a task, moving it when its phase/floor changed. */
  const saveTask = (taskId: string, phaseId: string, floorId: string, task: Omit<Task, "id">) =>
    setPhases((list) => {
      const without = list.map((ph) => ({ ...ph, floors: ph.floors.map((fl) => ({ ...fl, tasks: fl.tasks.filter((t) => t.id !== taskId) })) }));
      const inPlace = list.some((ph) => ph.id === phaseId && ph.floors.some((fl) => fl.id === floorId && fl.tasks.some((t) => t.id === taskId)));
      if (inPlace) return mapTasks(list, (t) => (t.id === taskId ? { ...task, id: taskId } : t));
      return without.map((ph) =>
        ph.id !== phaseId ? ph : { ...ph, floors: ph.floors.map((fl) => (fl.id === floorId ? { ...fl, tasks: [...fl.tasks, { ...task, id: taskId }] } : fl)) },
      );
    });

  const deleteTask = (taskId: string) =>
    setPhases((list) => list.map((ph) => ({ ...ph, floors: ph.floors.map((fl) => ({ ...fl, tasks: fl.tasks.filter((t) => t.id !== taskId) })) })));

  // ── Команда ──
  const initialsFor = (name: string, exceptId?: string) => {
    const clean = name.replace(/[«»"]/g, "").trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const base = (words.length > 1 ? words[0][0] + words[1][0] : clean.slice(0, 2)).toUpperCase();
    let ava = base, n = 2;
    while (team.some((t) => t.ava === ava && t.id !== exceptId)) ava = base + n++;
    return ava;
  };

  /** Creates or updates a member; returns the saved member */
  const saveMember = (data: Omit<TeamMember, "id" | "ava">, id?: string) => {
    const old = id ? team.find((m) => m.id === id) : undefined;
    if (old) {
      const saved = { ...old, ...data };
      setTeam((list) => list.map((m) => (m.id === id ? saved : m)));
      // keep task assignee labels in sync
      setPhases((list) =>
        mapTasks(list, (t) => (t.assignee === old.ava || t.assigneeName === old.name ? { ...t, assigneeName: saved.name, assigneeColor: saved.color } : t)),
      );
      return saved;
    }
    const member: TeamMember = { ...data, id: uid("t_"), ava: initialsFor(data.name) };
    setTeam((list) => [...list, member]);
    return member;
  };

  const deleteMember = (id: string) => setTeam((list) => list.filter((m) => m.id !== id));

  // ── Склад ──
  const addMaterial = (m: Omit<Material, "id">, who: string) => {
    const id = uid("m_");
    setMaterials((list) => [...list, { ...m, id }]);
    if (m.qty > 0) setOperations((ops) => [{ type: "in", mat: id, qty: m.qty, unit: m.unit, whon: who, phase: m.phase, ...nowStamp() }, ...ops]);
  };

  /** Stock in/out; returns an error message or null */
  const addOperation = (op: Omit<Operation, "unit">): string | null => {
    const mat = materials.find((m) => m.id === op.mat);
    if (!mat) return "Выберите материал";
    if (op.type === "out" && op.qty > mat.qty) return `Недостаточно на складе: ${fmtNum(mat.qty)} ${mat.unit}`;
    setMaterials((list) => list.map((m) => (m.id === op.mat ? { ...m, qty: op.type === "in" ? m.qty + op.qty : Math.max(0, m.qty - op.qty) } : m)));
    setOperations((ops) => [{ ...op, unit: mat.unit }, ...ops]);
    return null;
  };

  const addDelivery = (d: Delivery) => {
    setDeliveries((list) => [...list, d]);
    if (d.status === "done") setMaterials((list) => list.map((m) => (m.id === d.mat ? { ...m, qty: m.qty + d.qty } : m)));
  };

  return {
    phases, team, materials, operations, deliveries,
    addPhase, addFloor, deleteFloor, addTask, updateTask, saveTask, deleteTask,
    saveMember, deleteMember, addMaterial, addOperation, addDelivery,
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
