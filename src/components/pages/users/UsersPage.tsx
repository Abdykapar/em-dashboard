/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from "@mui/material";
import React, { useState } from "react";
import UsersHeader from "./UsersHeader";
import UsersContent from "./UsersContent";
import { useClientsList } from "@/hooks/service/useClientsList";
import { useSourceList } from "@/hooks/service/useSourceList";
import RowVerticalIcon from "@/components/icons/RowVerticalIcon";
import LinearSettingsIcon from "@/components/icons/LinearSettingsIcon";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { BuildingInterface } from "@/services/building.service";

const all = { name: "Все", value: "all" };

const menus = [
  { name: <RowVerticalIcon />, value: "row" },
  { name: <LinearSettingsIcon />, value: "slider" },
];

export default function UsersPage() {
  const { data, count, fetch, isLoading, currentPage } = useClientsList();
  const { data: sources } = useSourceList();
  const [value, setValue] = useState({
    tab: all,
    view: menus[0],
    search: "",
    data_source: "all",
  });

  const options = (sources ?? []) as BuildingInterface[];

  return (
    <SinglePageContext.Provider
      value={{ value: { ...value, fetch }, setValue }}
    >
      <Stack spacing={3}>
        <UsersHeader sources={options} menus={menus} />
        <UsersContent
          fetch={fetch}
          data={data}
          count={count}
          isLoading={isLoading}
          currentPage={currentPage}
        />
      </Stack>
    </SinglePageContext.Provider>
  );
}
