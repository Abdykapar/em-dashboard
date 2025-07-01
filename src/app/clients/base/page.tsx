import MainLayout from "@/components/layouts/MainLayout";
import ClientBaseCards from "@/components/pages/client/ClientBaseCards";
import ClientBaseData from "@/components/pages/client/ClientBaseData";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <Stack spacing={2}>
        <ClientBaseCards />
        <ClientBaseData />
      </Stack>
    </MainLayout>
  );
}
