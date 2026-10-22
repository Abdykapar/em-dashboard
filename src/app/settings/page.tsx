"use client";

import ProfileForm from "@/components/elements/ProfileForm";
// import UpdatesCard from '@/components/elements/UpdatesCard';
import MainLayout from "@/components/layouts/MainLayout";
import DirectorNameForm from "@/components/pages/general/DirectorNameForm";
import LanguageSelectForm from "@/components/pages/general/LanguageSelectForm";
import PaymentReminderForm from "@/components/pages/general/PaymentReminderForm";
import SignatureForm from "@/components/pages/general/SignatureForm";
import ThemeSelectForm from "@/components/pages/general/ThemeSelectForm";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "2fr 1fr",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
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
                  <SignatureForm />
                  <DirectorNameForm />
                  {/* <DashboardSettings /> */}
                  {/* <PushNotificationCard /> */}
                </Box>
                <PaymentReminderForm />
                {/* <AccountForm /> */}
              </Stack>
              {/* <UpdatesCard /> */}
            </Box>
            <ProfileForm />
          </Box>
        </Stack>
      </MainLayout>
    </Auth>
  );
}
