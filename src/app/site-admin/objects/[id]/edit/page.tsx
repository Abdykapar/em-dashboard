/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import SiteHeader from "@/components/site/SiteHeader";
import SiteSidebar from "@/components/site/SiteSidebar";
import { BuildingEditForm } from "@/components/site/BuildingForm";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BackButton from "@/components/elements/buttons/BackButton";
import { Box, Stack } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSourceList } from "@/hooks/service/useSourceList";
import { getWebsiteBuilding } from "@/services/website-building.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";

export default function EditObjectPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { language } = useSiteAdminContext();
  const { data } = useSourceList();
  const buildingOptions = useMemo(() => data?.map((d) => ({ label: d.name, value: d.id })), [data]);

  const [building, setBuilding] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchBuilding = useCallback(async () => {
    try {
      const response = await getWebsiteBuilding(params.id);
      setBuilding(response);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  }, [params.id]);

  useEffect(() => {
    fetchBuilding();
  }, [fetchBuilding]);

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
                <ContainerTitle title="Редактировать объект" base />
              </Stack>

              {isLoaded && building && (
                <BuildingEditForm
                  key={language.value}
                  building={building}
                  onUpdated={fetchBuilding}
                  onDeleted={() => router.push("/site-admin/objects")}
                  buildingOptions={buildingOptions}
                />
              )}
            </Stack>
          </CardLayout>
        </Box>
      </Box>
    </div>
  );
}
