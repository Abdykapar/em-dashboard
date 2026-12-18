"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import {
  Delivery, Material, Operation, Phase, TeamMember,
  deliveries as initialDeliveries, hierarchy, initialTeam, materials as initialMaterials, operations as initialOperations,
} from "../data";

/** Everything the object page shows for one construction object. */
export interface ProjectData {
  phases: Phase[];
  team: TeamMember[];
  materials: Material[];
  operations: Operation[];
  deliveries: Delivery[];
}

/** Object added from the list page (kept locally until a backend endpoint exists). */
export interface LocalObject {
  id: string;
  name: string;
  photo?: string; // object URL of the uploaded picture
}

/** Starting data of every object: the demo project. Updates are immutable, so sharing it is safe. */
const DEMO_PROJECT: ProjectData = {
  phases: hierarchy,
  team: initialTeam,
  materials: initialMaterials,
  operations: initialOperations,
  deliveries: initialDeliveries,
};

interface Store {
  localObjects: LocalObject[];
  addLocalObject: (o: LocalObject) => void;
  projectOf: (objectId: string) => ProjectData;
  updateProject: (objectId: string, recipe: (p: ProjectData) => ProjectData) => void;
}

const StoreContext = createContext<Store | null>(null);

/**
 * In-memory store for the Finance info section. Mounted in src/app/finance-info/layout.tsx
 * so data survives moving between the objects list and an object's page.
 */
export function FinanceInfoProvider({ children }: { children: React.ReactNode }) {
  const [localObjects, setLocalObjects] = useState<LocalObject[]>([]);
  const [projects, setProjects] = useState<Record<string, ProjectData>>({});

  const addLocalObject = useCallback((o: LocalObject) => setLocalObjects((list) => [...list, o]), []);
  const projectOf = useCallback((id: string) => projects[id] ?? DEMO_PROJECT, [projects]);
  const updateProject = useCallback(
    (id: string, recipe: (p: ProjectData) => ProjectData) => setProjects((all) => ({ ...all, [id]: recipe(all[id] ?? DEMO_PROJECT) })),
    [],
  );

  return <StoreContext.Provider value={{ localObjects, addLocalObject, projectOf, updateProject }}>{children}</StoreContext.Provider>;
}

export function useFinanceInfoStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useFinanceInfoStore must be used inside <FinanceInfoProvider>");
  return store;
}
