"use client";
import MainLayout from "@/components/layouts/MainLayout";
import UsersContent from "@/components/pages/users/UsersContent";
import UsersHeader from "@/components/pages/users/UsersHeader";
import Auth from "@/utils/Auth";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack spacing={3}>
          <UsersHeader />
          <UsersContent />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
