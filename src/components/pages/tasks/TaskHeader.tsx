"use client";

import Tabs, { Tab } from "@/components/elements/Tabs";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCalendarType } from "@/store/slices/scheduleSlice";
import { CalendarType } from "@/utils/contstants";
import { Box, IconButton } from "@mui/material";
import React, { useCallback, useState } from "react";

const tabs = [
  { name: "Личный", value: "all" },
  { name: "Продажа", value: "objects" },
  { name: "СММ", value: "documents" },
];

const calendarTabs = [
  { name: "Неделя", value: CalendarType.WEEKLY },
  { name: "Месяц", value: CalendarType.MONTHLY },
];

export default function TaskHeader() {
  const dispatch = useAppDispatch();
  const [tabs, setTabs] = useState([]);
  const [selectedTab, setSelectedTab] = React.useState<Tab | null>(null);
  const calendarType = useAppSelector((state) => state.schedule.calendarType);

  const handleAddDocument = () => {};

  const handleTab = useCallback(
    (tab: Tab) => {
      dispatch(setCalendarType(tab.value));
    },
    [dispatch, setCalendarType],
  );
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
          selectedTab={selectedTab?.value}
          onTabChange={(tab) => setSelectedTab(tab)}
        />
      </Box>

      <Tabs
        onTabChange={handleTab}
        tabs={calendarTabs}
        selectedTab={calendarType}
        type="secondary"
      />
    </Box>
  );
}
