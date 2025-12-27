"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppSelector } from "@/store/hooks";
import React from "react";
import ObjectList from "./ObjectsList";
import ObjectListGrid from "./ObjectsListGrid";

export default function ObjectListControl({
  Actions,
}: {
  Actions: React.ComponentType<{ data?: any }>;
}) {
  const listType = useAppSelector((s) => s.pages.objectsPage.listType);
  return listType === "row" ? (
    <ObjectList Actions={Actions} />
  ) : (
    <ObjectListGrid Actions={Actions} />
  );
}
