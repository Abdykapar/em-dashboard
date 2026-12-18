import { useCallback, useEffect, useRef, useState } from "react";
import * as api from "@/services/finance-info.service";
import { Deal, DealInput, Delivery, DeliveryInput, Floor, Material, Need, Operation, OperationInput, Phase, Task, TeamMember } from "../data";
import { Assumptions, DEFAULT_ASSUMPTIONS } from "../finance/calc";
import {
  assumptionsFromApi,
  assumptionsToApi,
  dealFromApi,
  dealToApi,
  deliveryFromApi,
  deliveryToApi,
  floorToApi,
  materialFromApi,
  materialToApi,
  memberFromApi,
  memberToApi,
  needFromApi,
  operationFromApi,
  operationToApi,
  phaseToApi,
  structureFromApi,
  taskToApi,
} from "../api/mappers";
import { apiErrorMessage, showApiError } from "../api/errors";

/** Everything the object page shows for one construction object. */
export interface ProjectData {
  phases: Phase[];
  team: TeamMember[];
  materials: Material[];
  operations: Operation[];
  deliveries: Delivery[];
  needs: Need[];
  deals: Deal[];
  assumptions: Assumptions;
}
type Key = keyof ProjectData;

const EMPTY: ProjectData = {
  phases: [],
  team: [],
  materials: [],
  operations: [],
  deliveries: [],
  needs: [],
  deals: [],
  assumptions: DEFAULT_ASSUMPTIONS,
};
const ALL = Object.keys(EMPTY) as Key[];
const STOCK: Key[] = ["materials", "operations", "needs"];
const ASSUMPTIONS_SAVE_DELAY = 600;

/** How each part of the page is fetched. */
function loaders(objectId: string): { [K in Key]: () => Promise<ProjectData[K]> } {
  return {
    phases: () => api.fiStructure(objectId).then(structureFromApi),
    team: () => api.fiTeam(objectId).then((list) => list.map(memberFromApi)),
    materials: () => api.fiMaterials(objectId).then((list) => list.map(materialFromApi)),
    operations: () => api.fiOperations(objectId).then((list) => list.map(operationFromApi)),
    deliveries: () => api.fiDeliveries(objectId).then((list) => list.map(deliveryFromApi)),
    needs: () => api.fiNeeds(objectId).then((list) => list.map(needFromApi)),
    deals: () => api.fiDeals(objectId).then((list) => list.map(dealFromApi)),
    assumptions: () => api.fiSettings(objectId).then(assumptionsFromApi),
  };
}

const mapTasks = (phases: Phase[], fn: (t: Task) => Task) =>
  phases.map((ph) => ({ ...ph, floors: ph.floors.map((fl) => ({ ...fl, tasks: fl.tasks.map(fn) })) }));

/**
 * Data and actions of one object, backed by the finance-info API.
 * Actions save to the server, then reload what they changed. They resolve to the
 * saved value, or `null` when saving failed (the error is already shown).
 */
export function useFinanceInfoState(objectId: string) {
  const [data, setData] = useState<ProjectData>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  // ignore responses that arrive after switching to another object
  const current = useRef(objectId);
  current.current = objectId;

  const reload = useCallback(
    async (keys: Key[]) => {
      const load = loaders(objectId);
      const values = await Promise.all(keys.map((k) => load[k]()));
      if (current.current !== objectId) return;
      setData((prev) => ({ ...prev, ...Object.fromEntries(keys.map((k, i) => [k, values[i]])) }));
    },
    [objectId],
  );

  const loadAll = useCallback(() => {
    setLoading(true);
    setLoadError("");
    setData(EMPTY);
    reload(ALL)
      .catch((e) => current.current === objectId && setLoadError(apiErrorMessage(e, "Не удалось загрузить данные объекта")))
      .finally(() => current.current === objectId && setLoading(false));
  }, [objectId, reload]);

  useEffect(loadAll, [loadAll]);

  /** Runs a request, then reloads `keys`; on failure shows the error and resolves to null. */
  const mutate = useCallback(
    async <T>(request: () => Promise<T>, keys: Key[]): Promise<T | null> => {
      try {
        const result = await request();
        await reload(keys);
        return result;
      } catch (e) {
        showApiError(e);
        reload(keys).catch(() => undefined); // drop optimistic changes
        return null;
      }
    },
    [reload],
  );

  // ── Структура ──
  const addPhase = (p: Omit<Phase, "id" | "floors">) => mutate(() => api.fiCreatePhase(phaseToApi(objectId, p)), ["phases"]);

  const addFloor = (phaseId: string, f: Omit<Floor, "id" | "tasks">) => mutate(() => api.fiCreateFloor(floorToApi(phaseId, f)), ["phases"]);

  const deleteFloor = (floorId: string) => mutate(() => api.fiDeleteFloor(floorId).then(() => true), ["phases"]);

  const addTask = (_phaseId: string, floorId: string, task: Omit<Task, "id">) =>
    mutate(() => api.fiCreateTask({ floor: floorId, ...taskToApi(task) }), ["phases"]);

  /** Shown right away, then saved. */
  const updateTask = (taskId: string, patch: Partial<Task>) => {
    setData((d) => ({ ...d, phases: mapTasks(d.phases, (t) => (t.id === taskId ? { ...t, ...patch } : t)) }));
    return mutate(() => api.fiUpdateTask(taskId, taskToApi(patch)), ["phases"]);
  };

  /** Replaces a task; a new floor moves it. */
  const saveTask = (taskId: string, _phaseId: string, floorId: string, task: Omit<Task, "id">) =>
    mutate(() => api.fiUpdateTask(taskId, { floor: floorId, ...taskToApi(task) }), ["phases"]);

  const deleteTask = (taskId: string) => mutate(() => api.fiDeleteTask(taskId).then(() => true), ["phases"]);

  // ── Команда (tasks show the assignee's name and colour, so they reload too) ──
  const saveMember = (member: Omit<TeamMember, "id" | "ava">, id?: string) =>
    mutate(
      () =>
        (id ? api.fiUpdateMember(id, memberToApi(member)) : api.fiCreateMember({ data_source: objectId, ...memberToApi(member) })).then(
          memberFromApi,
        ),
      ["team", "phases"],
    );

  const deleteMember = (id: string) => mutate(() => api.fiDeleteMember(id).then(() => true), ["team", "phases"]);

  // ── Склад ──
  const addMaterial = (m: Omit<Material, "id">, performedBy?: string) =>
    mutate(() => api.fiCreateMaterial(materialToApi(objectId, m, performedBy)), STOCK);

  /** Stock in / out; resolves to an error message (shown in the form) or null. */
  const addOperation = async (op: OperationInput): Promise<string | null> => {
    try {
      await api.fiCreateOperation(operationToApi(op));
    } catch (e) {
      return apiErrorMessage(e);
    }
    await reload(STOCK).catch(showApiError);
    return null;
  };

  const addDelivery = (d: DeliveryInput) => mutate(() => api.fiCreateDelivery(deliveryToApi(d)), ["deliveries", ...STOCK]);

  // ── Финансы: deals of the object ──
  const addDeal = (d: DealInput) => mutate(() => api.fiCreateDeal({ data_source: objectId, ...dealToApi(d) }), ["deals"]);

  /** Shown right away, then saved. */
  const updateDeal = (id: string, patch: Partial<DealInput>) => {
    setData((d) => ({ ...d, deals: d.deals.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
    return mutate(() => api.fiUpdateDeal(id, dealToApi(patch)), ["deals"]);
  };

  const deleteDeal = (id: string) => mutate(() => api.fiDeleteDeal(id).then(() => true), ["deals"]);

  // ── Финансы: assumptions apply at once and are saved after typing pauses ──
  // a pending save still runs after leaving the page: it already knows its object
  const saveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const setAssumptions = (next: Assumptions) => {
    setData((d) => ({ ...d, assumptions: next }));
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      api.fiSaveSettings(objectId, assumptionsToApi(next)).catch((e) => showApiError(e, "Не удалось сохранить допущения"));
    }, ASSUMPTIONS_SAVE_DELAY);
  };

  return {
    ...data,
    loading,
    loadError,
    retry: loadAll,
    addPhase, addFloor, deleteFloor, addTask, updateTask, saveTask, deleteTask,
    saveMember, deleteMember, addMaterial, addOperation, addDelivery,
    addDeal, updateDeal, deleteDeal,
    setAssumptions,
  };
}

export type FinanceInfoState = ReturnType<typeof useFinanceInfoState>;
