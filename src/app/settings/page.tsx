"use client";
import AccountForm from "@/components/elements/AccountForm";
import DashboardSettings from "@/components/elements/DashboardSettings";
import FormikForm from "@/components/elements/forms/FormikForm";
import ProfileForm from "@/components/elements/ProfileForm";
import PushNotificationCard from "@/components/elements/PushNotificationCard";
import UpdatesCard from "@/components/elements/UpdatesCard";
import MainLayout from "@/components/layouts/MainLayout";
import LanguageSelectForm from "@/components/pages/general/LanguageSelectForm";
import ThemeSelectForm from "@/components/pages/general/ThemeSelectForm";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
          <Stack spacing={2}>
            <Box
              sx={{
                display: "grid",
                gap: "1rem",
                gridTemplateColumns: "2fr 1fr",
              }}
            >
              <Stack spacing={2}>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                >
                  <LanguageSelectForm />
                  <ThemeSelectForm />
                  <DashboardSettings />
                  <PushNotificationCard />
                </Box>
                <AccountForm />
                <UpdatesCard />
              </Stack>
              <ProfileForm />
            </Box>
          </Stack>
        </FormikForm>
      </MainLayout>
    </Auth>
  );
}
