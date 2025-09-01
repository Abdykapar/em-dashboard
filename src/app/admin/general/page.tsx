import InfoCard from "@/components/elements/cards/InfoCard";
import MainLayout from "@/components/layouts/MainLayout";
import AdminMain from "@/components/pages/admin/AdminMain";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack spacing={3}>
          <Box sx={{ display: "flex", gap: "1rem" }}>
            <InfoCard status="Пользователи" count={63} />
            <InfoCard status="Активные" active count={34} />
            <InfoCard status="Не активные" count={24} />
            <InfoCard status="Заблокирован" count={4} />
          </Box>

          <AdminMain />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
