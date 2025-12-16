/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { IconButton, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import ObjectMenu from "./ObjectMenu";
import ObjectFilterCard from "./ObjectFilterCard";
import ObjectListControl from "./ObjectListControl";
import TrashIcon from "@/components/icons/TrashIcon";
import CopyIcon from "@/components/icons/CopyIcon";
import Edit2Icon from "@/components/icons/Edit2Icon";
import { useBuildingsList } from "@/hooks/service/useBuildingsList";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { useApartmentsList } from "@/hooks/service/useApartmentsList";

const Actions = () => (
  <>
    <IconButton>
      <TrashIcon />
    </IconButton>
    <IconButton>
      <CopyIcon />
    </IconButton>
    <IconButton>
      <Edit2Icon />
    </IconButton>
  </>
);

export default function ObjectsCrud() {
  const { data, fetch } = useBuildingsList();
  const { data: apartments, fetch: fetchApartments } = useApartmentsList();
  const [value, setValue] = useState<any>(null);

  useEffect(() => {
    if (!value?.tab) {
      const first: any = data?.[0];
      setValue({
        ...value,
        tab: first ? { name: first.name, value: first.id } : null,
      });
    }
  }, [data]);

  return (
    <SinglePageContext.Provider
      value={{
        value: {
          ...value,
          buildings: data,
          fetchBuildings: fetch,
          fetchApartments,
          apartments,
        },
        setValue,
      }}
    >
      <Stack spacing={2}>
        <ObjectMenu />
        <ObjectFilterCard />
        <ObjectListControl Actions={Actions} />
      </Stack>
    </SinglePageContext.Provider>
  );
}
