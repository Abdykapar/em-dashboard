import { Box, Button } from "@mui/material";
import React from "react";

export interface Tab {
  name: string;
  value: string;
}

export default function Tabs({
  tabs,
  onTabChange,
  selectedTab,
  secondary,
}: {
  tabs: Tab[];
  onTabChange?: (tab: Tab) => void;
  selectedTab?: string;
  secondary?: boolean;
}) {
  return (
    <Box sx={{ display: "flex", gap: "1rem" }}>
      {tabs.map((tab) => (
        <Button
          key={tab.value}
          onClick={() => onTabChange?.(tab)}
          className={
            tab.value === selectedTab
              ? secondary
                ? "outline-btn"
                : "primary-btn"
              : "text-btn"
          }
        >
          {tab.name}
        </Button>
      ))}
    </Box>
  );
}
