"use client";
import MainLayout from "@/components/layouts/MainLayout";

import ClientBaseCards from "@/components/pages/client/ClientBaseCards";
import ClientBaseData from "@/components/pages/client/ClientBaseData";
import Auth from "@/utils/Auth";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack spacing={2}>
          <ClientBaseCards />
          <ClientBaseData />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
