import MainLayout from "@/components/layouts/MainLayout";
import EmailForm from "@/components/pages/admin/EmailForm";
import RoleForm from "@/components/pages/admin/RoleForm";
import UserForm from "@/components/pages/admin/UserForm";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Box
          sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
        >
          <Stack spacing={2}>
            <UserForm />
            <RoleForm />
            <EmailForm />
          </Stack>
        </Box>
      </MainLayout>
    </Auth>
  );
}
