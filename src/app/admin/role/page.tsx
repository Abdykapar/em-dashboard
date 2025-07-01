import MainLayout from "@/components/layouts/MainLayout";
import ExtraFunctions from "@/components/pages/admin/ExtraFunctions";
import NewRoleForm from "@/components/pages/admin/NewRoleForm";
import RoleList from "@/components/pages/admin/RoleList";
import RoleSettingsForm from "@/components/pages/admin/RoleSettingsForm";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <Box
        sx={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "1fr 1fr 1fr",
        }}
      >
        <Stack spacing={2}>
          <NewRoleForm />
          <RoleList />
        </Stack>
        <RoleSettingsForm />
        <ExtraFunctions />
      </Box>
    </MainLayout>
  );
}
