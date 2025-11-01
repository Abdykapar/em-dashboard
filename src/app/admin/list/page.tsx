"use client";
import BackButton from "@/components/elements/buttons/BackButton";
import PrimaryButton, {
  TextButton,
} from "@/components/elements/buttons/Buttons";
import MainLayout from "@/components/layouts/MainLayout";
import { Box, Stack } from "@mui/material";
import React from "react";
import AdminUsersList from "@/components/pages/admin/AdminUsersList";
import Auth from "@/utils/Auth";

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
            <Box sx={{ display: "flex", gap: "1rem" }}>
              <BackButton />
              <PrimaryButton label="Просроченные" />
              <TextButton label="Оплачено" />
              <TextButton label="Частично" />
              <TextButton label="Переплата" />
            </Box>
          </Box>

          <AdminUsersList />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
