import BackButton from "@/components/elements/buttons/BackButton";
import BaseSelectForm from "@/components/elements/forms/BaseSelectForm";
import TaskBoard from "@/components/elements/taskBoard";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function FunnelDetails() {
  return (
    <Stack gap="1rem">
      <BackButton label="Анна Де Армас" />
      {/* <Box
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
      </Box> */}

      <TaskBoard />
    </Stack>
  );
}
