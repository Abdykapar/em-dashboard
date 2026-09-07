"use client";

import SiteHeader from "@/components/site/SiteHeader";
import SiteSidebar from "@/components/site/SiteSidebar";
import { BuildingCreateForm } from "@/components/site/BuildingForm";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BackButton from "@/components/elements/buttons/BackButton";
import { Box, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useSourceList } from "@/hooks/service/useSourceList";

export default function AddObjectPage() {
  const router = useRouter();
  const { data } = useSourceList();
  const buildingOptions = useMemo(() => data?.map((d) => ({ label: d.name, value: d.id })), [data]);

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
                <BackButton link="/site-admin/objects" />
                <ContainerTitle title="Добавить объект" base />
              </Stack>

              <BuildingCreateForm
                onCreated={() => router.push("/site-admin/objects")}
                buildingOptions={buildingOptions}
              />
            </Stack>
          </CardLayout>
        </Box>
      </Box>
    </div>
  );
}
