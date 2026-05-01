import { BaseTitle } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { useSourceList } from "@/hooks/service/useSourceList";
import { Box, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";

export default function BuildingPage() {
  const { data } = useSourceList();
  const router = useRouter();

  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          columnGap: "1rem",
          rowGap: "24px",
        }}
      >
        {data?.map((building) => (
          <Stack
            onClick={() => router.push(`/buildings/${building?.id}`)}
            spacing={2}
            key={building?.id}
            sx={{ width: "208px", cursor: "pointer" }}
          >
            <Box
              sx={{
                width: "208px",
                height: "208px",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#D9D9D9",
              }}
            >
              {building?.photo ? (
                <img
                  src={building.photo.file}
                  alt=""
                  width={208}
                  height={208}
                  style={{ objectFit: "cover", borderRadius: "8px" }}
                />
              ) : (
                <img src={"/images/pic.png"} alt="" />
              )}
            </Box>
            <BaseTitle sxStyle={{ fontSize: "18px" }}>
              {building?.name}
            </BaseTitle>
          </Stack>
        ))}
      </Box>
    </CardLayout>
  );
}
