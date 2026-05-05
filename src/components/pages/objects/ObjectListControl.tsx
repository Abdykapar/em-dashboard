"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppSelector } from "@/store/hooks";
import React, { useCallback, useContext } from "react";
import ObjectList from "./ObjectsList";
import ObjectListGrid from "./ObjectsListGrid";
import SinglePageContext from "@/utils/context/SinglePageContext";
import BasePagination from "@/components/elements/BasePagination";
import { Stack } from "@mui/material";

const PAGE_SIZE = 10;

export default function ObjectListControl({
  Actions,
}: {
  Actions: React.ComponentType<{ data?: any }>;
}) {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  const { apartments = [] } = value ?? {};
  const listType = useAppSelector((s) => s.pages.objectsPage.listType);

  const handlePagination = useCallback(
    (e: React.ChangeEvent<unknown>, page: number) => {
      const params = {
        ...(value?.apartmentParams ?? {}),
        page: page - 1,
        pageSize: PAGE_SIZE
      };

      setValue?.({ ...value, apartmentParams: params });
      value?.fetchApartments(params);
    },
    [setValue, value]
  );

  return (
    <Stack spacing={2}>
      {listType === "row" ? (
        <ObjectList data={apartments} Actions={Actions} />
      ) : (
        <ObjectListGrid data={apartments} Actions={Actions} />
      )}
      {value?.apartmentsCount > PAGE_SIZE ? (
        <BasePagination
          count={Math.ceil(value.apartmentsCount / PAGE_SIZE)}
          page={value?.apartmentsCurrentPage}
          onChange={handlePagination}
        />
      ) : null}
    </Stack>
  );
}
