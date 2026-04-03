import InfoCard from "@/components/elements/cards/InfoCard";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import UserAvatar from "@/components/elements/UserAvatar";
import FilterIcon from "@/components/icons/FilterIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import React from "react";

const statusOptions = [
  { label: "Новые", value: "new", count: 122 },
  { label: "В обработке", value: "pending", count: 34 },
  { label: "Подготовка документов", value: "awaiting_documents", count: 24 },
  { label: "Закрытие сделки", value: "done", count: 4 },
];

function ManagerCard() {
  const router = useRouter();
  return (
    <Box sx={{ width: "368px" }}>
      <CardLayout>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <UserAvatar />
            <Box sx={{ display: "flex", gap: "1rem" }}>
              <Box>Н: 134</Box>
              <Box>О: 13</Box>
              <Box>П: 13</Box>
              <Box>З: 13</Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <Stack spacing={1}>
              <BaseText>Иванов Иван</BaseText>
              <BaseText2>Менеджер</BaseText2>
            </Stack>

            <IconButton onClick={() => router.push("/funnel/1")}>
              <FilterIcon color="var(--mui-palette-primary-main)" />
            </IconButton>
          </Box>
        </Stack>
      </CardLayout>
    </Box>
  );
}

export default function FunnelPage() {
  return (
    <Stack spacing={2}>
      <Box sx={{ display: "flex", justifyContent: "flex-start", gap: "1rem" }}>
        {statusOptions.map((option) => (
          <InfoCard
            key={option.value}
            info
            handleClick={() => {}}
            status={option.label}
            count={option.count}
          />
        ))}
      </Box>

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        <ManagerCard />
        <ManagerCard />
        <ManagerCard />
      </Box>
    </Stack>
  );
}
