/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Tabs, { Tab } from "@/components/elements/Tabs";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import useModalHook from "@/hooks/useModalHook";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCalendarType } from "@/store/slices/scheduleSlice";
import { CalendarType } from "@/utils/contstants";
import { Box, IconButton } from "@mui/material";
import React, { useCallback } from "react";
import TaskCreateTab from "./TaskCreateTab";
import { Edit2 } from "lucide-react";
import TaskTabs from "./TaskTabs";

const calendarTabs = [
  { name: "Неделя", value: CalendarType.WEEKLY },
  { name: "Месяц", value: CalendarType.MONTHLY }
];

export default function TaskHeader({ tabs, selectedTab, setSelectedTab, fetchBoards }: any) {
  const dispatch = useAppDispatch();

  const calendarType = useAppSelector((state) => state.schedule.calendarType);

  const { setOpen, Modal: TaskModal } = useModalHook(TaskCreateTab);
  const { setOpen: openTasks, Modal: TaskTabsModal } = useModalHook(TaskTabs);

  const handleAddDocument = () => {
    setOpen(true);
  };

  const handleTab = useCallback(
    (tab: Tab) => {
      dispatch(setCalendarType(tab.value));
    },
    [dispatch]
  );
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap"
        }}
      >
        <IconButton onClick={() => openTasks(true)}>
          <Edit2 style={{ width: "20px", height: "20px" }} color="var(--mui-palette-grey-300)" />
        </IconButton>
        <IconButton onClick={handleAddDocument}>
          <AddSquareIcon />
        </IconButton>
        <Tabs tabs={tabs} selectedTab={selectedTab?.value} onTabChange={(tab) => setSelectedTab(tab)} />
      </Box>

      {selectedTab ? (
        <Tabs onTabChange={handleTab} tabs={calendarTabs} selectedTab={calendarType} type="secondary" />
      ) : null}

      <TaskModal fetchBoards={fetchBoards} />
      <TaskTabsModal fetchBoards={fetchBoards} />
    </Box>
  );
}
