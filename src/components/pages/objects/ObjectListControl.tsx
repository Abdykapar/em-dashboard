"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppSelector } from "@/store/hooks";
import React, { useContext } from "react";
import ObjectList from "./ObjectsList";
import ObjectListGrid from "./ObjectsListGrid";
import SinglePageContext from "@/utils/context/SinglePageContext";

export default function ObjectListControl({
  Actions,
}: {
  Actions: React.ComponentType<{ data?: any }>;
}) {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const { apartments = [] } = value ?? {};
  const listType = useAppSelector((s) => s.pages.objectsPage.listType);
  return listType === "row" ? (
    <ObjectList data={apartments} Actions={Actions} />
  ) : (
    <ObjectListGrid data={apartments} Actions={Actions} />
  );
}
