"use client";
import { Tab } from "@/components/elements/Tabs";
import MainLayout from "@/components/layouts/MainLayout";
import TaskHeader from "@/components/pages/tasks/TaskHeader";
import TaskSchedule from "@/components/pages/tasks/TaskSchedule";
import { useBoardList } from "@/hooks/service/useBoardList";
import Auth from "@/utils/Auth";
import { Stack } from "@mui/material";
import React, { useEffect, useMemo } from "react";

function TaskPage() {
  const [selectedTab, setSelectedTab] = React.useState<Tab | null>(null);
  const { data, fetch: fetchBoards } = useBoardList();

  const tabs = useMemo(() => data?.map((t) => ({ name: t.name, value: t.id, ...t })), [data]);

  useEffect(() => {
    if (tabs?.length) {
      if (!tabs.some((t) => t.value === selectedTab?.value)) {
        setSelectedTab(tabs[0] ?? null);
      }
    }
  }, [tabs]);

  return (
    <Stack spacing={2}>
      <TaskHeader
        fetchBoards={fetchBoards}
        tabs={tabs}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
      {selectedTab ? <TaskSchedule tab={selectedTab} /> : null}
    </Stack>
  );
}

export default function page() {
  return (
    <Auth>
      <MainLayout contentSx={{ backgroundColor: "background.paper" }}>
        <TaskPage />
      </MainLayout>
    </Auth>
  );
}
