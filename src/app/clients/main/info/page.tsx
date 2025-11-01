"use client";
import BackButton from "@/components/elements/buttons/BackButton";
import MainLayout from "@/components/layouts/MainLayout";
import ClientCredencialsForm from "@/components/pages/client/ClientCredencialsForm";
import ClientInfoCard from "@/components/pages/client/ClientInfoCard";
import PaymentScheduleCard from "@/components/pages/client/PaymentScheduleCard";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Box
          sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
        >
          <Stack spacing={2}>
            <BackButton />
            <ClientInfoCard />
            <ClientCredencialsForm />
          </Stack>

          <PaymentScheduleCard />
        </Box>
      </MainLayout>
    </Auth>
  );
}
