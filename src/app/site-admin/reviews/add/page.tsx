"use client";

import SiteHeader from "@/components/site/SiteHeader";
import SiteSidebar from "@/components/site/SiteSidebar";
import { ReviewCreateForm } from "@/components/site/ReviewForm";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BackButton from "@/components/elements/buttons/BackButton";
import { Box, Stack } from "@mui/material";
import { useRouter } from "next/navigation";

export default function AddReviewPage() {
  const router = useRouter();

  return (
    <div className="site-admin-page">
      <SiteHeader />

      <Box sx={{ display: "flex", minHeight: "calc(100vh - 88px)" }}>
        <SiteSidebar />
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            padding: "24px",
            backgroundColor: "var(--mui-palette-background-default)",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <CardLayout>
            <Stack spacing={2}>
              <Stack sx={{ flexDirection: "row", alignItems: "center", gap: "1rem" }}>
                <BackButton link="/site-admin/reviews" />
                <ContainerTitle title="Добавить отзыв" base />
              </Stack>

              <ReviewCreateForm onCreated={() => router.push("/site-admin/reviews")} />
            </Stack>
          </CardLayout>
        </Box>
      </Box>
    </div>
  );
}
