"use client";

import ArrowLeft from "@/components/icons/ArrowLeft";
import { Box, IconButton } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";
import BaseText from "../Texts";

export default function BackButton({
  link,
  label,
}: {
  link?: string;
  label?: string;
}) {
  const router = useRouter();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      <IconButton onClick={() => (link ? router.push(link) : router.back())}>
        <ArrowLeft />
      </IconButton>

      {label && <BaseText>{label}</BaseText>}
    </Box>
  );
}
