import BackButton from "@/components/elements/buttons/BackButton";
import ProfileCard from "@/components/elements/cards/ProfileCard";
import MainLayout from "@/components/layouts/MainLayout";
import ProfileTable from "@/components/pages/profile/ProfileTable";
import Auth from "@/utils/Auth";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack gap="1rem">
          <BackButton />

          <ProfileCard />

          <ProfileTable />
        </Stack>
      </MainLayout>
    </Auth>
  );
}
