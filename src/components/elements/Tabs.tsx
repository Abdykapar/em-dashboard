"use client";

import { Box, Button } from "@mui/material";
import React, { ReactNode, useCallback } from "react";

export interface Tab {
  name: string | ReactNode;
  value: string;
}

export default function Tabs({
  tabs,
  onTabChange,
  selectedTab,
  type = "default",
}: {
  tabs: Tab[];
  onTabChange?: (tab: Tab) => void;
  selectedTab?: string;
  type?: "default" | "secondary" | "icon";
}) {
  const getClassName = useCallback(
    (tab: Tab) => {
      if (tab.value === selectedTab) {
        switch (type) {
          case "icon":
            return "primary-icon-btn";
          case "secondary":
            return "outline-btn";
          default:
            return "primary-btn";
        }
      } else {
        switch (type) {
          case "icon":
            return "white-icon-btn";
          default:
            return "text-btn";
        }
      }
    },
    [selectedTab, type],
  );
  return (
    <Box sx={{ display: "flex", gap: "1rem" }}>
      {tabs.map((tab) => (
        <Button
          key={tab.value}
          onClick={() =>
            selectedTab === tab.value ? null : onTabChange?.(tab)
          }
          className={getClassName(tab)}
        >
          {tab.name}
        </Button>
      ))}
    </Box>
  );
}
