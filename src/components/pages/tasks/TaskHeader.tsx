"use client";

import Tabs from "@/components/elements/Tabs";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import { Box, IconButton } from "@mui/material";
import React from "react";

const tabs = [
  { name: "Личный", value: "all" },
  { name: "Продажа", value: "objects" },
  { name: "СММ", value: "documents" },
];

const calendarTabs = [
  { name: "Неделя", value: "week" },
  { name: "Месяц", value: "month" },
];

export default function TaskHeader() {
  const [selectedTab, setSelectedTab] = React.useState(tabs[0]);
  const handleAddDocument = () => {};
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <IconButton onClick={handleAddDocument}>
          <AddSquareIcon />
        </IconButton>
        <Tabs
          tabs={tabs}
          selectedTab={selectedTab}
          onTabChange={(tab) => setSelectedTab(tab)}
        />
      </Box>

      <Tabs tabs={calendarTabs} selectedTab={calendarTabs[0]} secondary />
    </Box>
  );
}
