import { useState } from "react";

/** Ids, not objects: resolved against current data so newly added tasks show up. */
export interface TableFilter { phaseId: string; floorId?: string }

/**
 * Shared selection of the structure tree and the task table.
 * Opening a phase/floor in the tree also filters the table; collapsing a floor keeps the filter.
 */
export function useStructureSelection() {
  const [openPhase, setOpenPhase] = useState<string | null>(null);
  const [openFloor, setOpenFloor] = useState<string | null>(null);
  const [filter, setFilter] = useState<TableFilter | null>(null);

  const reset = () => {
    setOpenPhase(null);
    setOpenFloor(null);
    setFilter(null);
  };

  const togglePhase = (phaseId: string) => {
    if (openPhase === phaseId) return reset();
    setOpenPhase(phaseId);
    setFilter({ phaseId });
  };

  const selectFloor = (phaseId: string, floorId: string) => {
    setOpenPhase(phaseId);
    setOpenFloor(floorId);
    setFilter({ phaseId, floorId });
  };

  const toggleFloor = (phaseId: string, floorId: string) => (openFloor === floorId ? setOpenFloor(null) : selectFloor(phaseId, floorId));

  return { openPhase, openFloor, filter, reset, togglePhase, selectFloor, toggleFloor };
}

export type StructureSelection = ReturnType<typeof useStructureSelection>;
