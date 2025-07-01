"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import RadioForm from "@/components/elements/forms/RadioForm";
import LayerIcon from "@/components/icons/LayerIcon";
import LockIcon from "@/components/icons/LockIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function ExtraFunctions() {
  const extraFunctions = [
    {
      key: "book_sale",
      title: "Бронировать & Продажа",
    },
    {
      key: "share_only",
      title: "Только делиться",
    },
  ];

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <LockIcon />
        {/* <GreenLockIcon /> */}
        {children}
      </Box>
    );
  }

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Доп функции' Icon={<LayerIcon />} />

        <RadioForm options={extraFunctions} Wrapper={Wrapper} />
      </Stack>
    </CardLayout>
  );
}
