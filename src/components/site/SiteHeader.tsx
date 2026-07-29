"use client";
import React from "react";
import IconButton from "@mui/material/IconButton";
import ArrowLeft from "@/components/icons/ArrowLeft";
import { Box } from "@mui/material";
import BaseText from "@/components/elements/Texts";
import { useRouter } from "next/navigation";

export default function SiteHeader({ siteUrl = "nurkeldikurulish.kg" }: { siteUrl?: string }) {
  const router = useRouter();
  return (
    <Box className="site-header" sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Box
        sx={{
          position: "absolute",
          left: "24px",
          height: "100%",
          display: "flex",
          alignItems: "center"
        }}
      >
        <IconButton onClick={() => router.push("/main")}>
          <ArrowLeft />
        </IconButton>
      </Box>
      <BaseText>{siteUrl}</BaseText>
    </Box>
  );
}
