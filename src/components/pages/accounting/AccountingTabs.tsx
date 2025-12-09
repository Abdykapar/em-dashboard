"use client";

import { WhiteButton } from "@/components/elements/buttons/Buttons";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import Tabs, { Tab } from "@/components/elements/Tabs";
import { Box } from "@mui/material";
import React, { useCallback, useEffect, useMemo } from "react";
import debounce from "lodash.debounce";

export default function AccountingTabs({
  tabs,
  setSelectedTab,
  selectedTab,
  fetch,
}: {
  fetch: (status: string, search?: string) => void;
  tabs: Tab[];
  selectedTab: Tab;
  setSelectedTab: (tab: Tab) => void;
}) {
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        console.log("Search:", value);

        fetch(selectedTab.value, value);
      }, 500),
    []
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      debouncedSearch(e.target.value);
    },
    [debouncedSearch]
  );

  return (
    <Box sx={{ display: "flex", gap: "1rem", justifyContent: "space-between" }}>
      <Tabs
        tabs={tabs}
        selectedTab={selectedTab.value}
        onTabChange={(tab) => setSelectedTab(tab)}
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <BaseInputForm
          placeholder="Поиск..."
          inputProps={{
            style: {
              background: "var(--mui-palette-backgroundSecondary-main)",
            },
          }}
          handleChange={handleSearch}
        />
        {/* <WhiteButton label="Напоминание" /> */}
      </Box>
    </Box>
  );
}
