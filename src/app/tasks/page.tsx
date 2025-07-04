import MainLayout from "@/components/layouts/MainLayout";
import TaskHeader from "@/components/pages/tasks/TaskHeader";
import TaskSchedule from "@/components/pages/tasks/TaskSchedule";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout contentSx={{ backgroundColor: "background.paper" }}>
      <Stack spacing={2}>
        <TaskHeader />
        <TaskSchedule />
      </Stack>
    </MainLayout>
  );
}
