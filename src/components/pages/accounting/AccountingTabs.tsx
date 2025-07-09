"use client";

import { WhiteButton } from "@/components/elements/buttons/Buttons";
import SelectForm from "@/components/elements/forms/SelectForm";
import Tabs, { Tab } from "@/components/elements/Tabs";
import { Box } from "@mui/material";
import React, { useState } from "react";

const tabs = [
  { name: "Просроченные", value: "all" },
  { name: "Оплачено", value: "objects" },
  { name: "Частично", value: "documents" },
  { name: "Переплата", value: "pe" },
];

export default function AccountingTabs() {
  const [selectedTab, setSelectedTab] = useState<Tab>(tabs[0]);
  return (
    <Box sx={{ display: "flex", gap: "1rem", justifyContent: "space-between" }}>
      <Tabs
        tabs={tabs}
        selectedTab={selectedTab.value}
        onTabChange={(tab) => setSelectedTab(tab)}
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <SelectForm width='240px' backgroundSecondary />
        <WhiteButton label='Напоминание' />
      </Box>
    </Box>
  );
}
