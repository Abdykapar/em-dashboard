"use client";

import BaseSelectForm from "@/components/elements/forms/BaseSelectForm";
import Tabs, { Tab } from "@/components/elements/Tabs";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { Box } from "@mui/material";
import React, { useContext } from "react";

export default function UsersHeader({
  tabs,
  menus,
}: {
  tabs: Tab[];
  menus: Tab[];
}) {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};

  return (
    <Box sx={{ display: "flex", gap: "1rem", justifyContent: "space-between" }}>
      <Tabs
        tabs={tabs}
        selectedTab={value?.tab?.value}
        onTabChange={(tab) => setValue?.({ ...value, tab })}
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <BaseSelectForm width="240px" backgroundSecondary />
        <Tabs
          type="icon"
          tabs={menus}
          selectedTab={value?.view?.value}
          onTabChange={(view) => setValue?.({ ...value, view })}
        />
      </Box>
    </Box>
  );
}
