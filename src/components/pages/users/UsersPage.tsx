/* eslint-disable @typescript-eslint/no-explicit-any */
import { Stack } from "@mui/material";
import React, { useEffect, useMemo, useRef, useState } from "react";
import UsersHeader from "./UsersHeader";
import UsersContent from "./UsersContent";
import { useClientsList } from "@/hooks/service/useClientsList";
import { useSourceList } from "@/hooks/service/useSourceList";
import RowVerticalIcon from "@/components/icons/RowVerticalIcon";
import LinearSettingsIcon from "@/components/icons/LinearSettingsIcon";
import SinglePageContext from "@/utils/context/SinglePageContext";
import debounce from "lodash.debounce";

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
  });
  const sourcesTabs = useMemo(() => {
    return [all, ...sources.map((s) => ({ name: s.name, value: s.id }))];
  }, [sources]);

  useEffect(() => {
    debouncedRef.current(value);
  }, [value, value.search, value.tab]);

  // create debounced fn once
  const debouncedRef = useRef(
    debounce((value) => {
      fetch({ page: 0, search: value?.search, data_source: value?.tab?.value });
    }, 500)
  );

  useEffect(() => {
    return () => {
      debouncedRef.current.cancel();
    };
  }, []);

  return (
    <SinglePageContext.Provider value={{ value, setValue }}>
      <Stack spacing={3}>
        <UsersHeader tabs={sourcesTabs} menus={menus} />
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
