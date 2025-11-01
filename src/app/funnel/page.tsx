"use client";
import MainLayout from "@/components/layouts/MainLayout";
import { Box, Stack } from "@mui/material";
import React from "react";
import TaskBoard from "@/components/elements/taskBoard";
import Auth from "@/utils/Auth";
import BaseSelectForm from "@/components/elements/forms/BaseSelectForm";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack gap="1rem">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", gap: "0.5rem" }}>
              <Box>НК: 45</Box>
              <Box>ВО: 134</Box>
              <Box>ПД: 13</Box>
              <Box>ЗС: 13</Box>
            </Box>

            <Box sx={{ display: "flex", gap: "1rem" }}>
              <BaseSelectForm backgroundSecondary width="272px" />
            </Box>
          </Box>

          <TaskBoard />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
