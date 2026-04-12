/* eslint-disable @typescript-eslint/no-explicit-any */
import InfoCard from "@/components/elements/cards/InfoCard";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import UserAvatar from "@/components/elements/UserAvatar";
import FilterIcon from "@/components/icons/FilterIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useSalesFunnelStatusCount } from "@/hooks/service/useSalesFunnelStatusCount";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { Box, IconButton, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo } from "react";

function ManagerCard({ user }: { user: any }) {
  const router = useRouter();
  const userName = `${user?.first_name ?? ""} ${user?.last_name ?? ""}`;
  return (
    <Box sx={{ width: "368px" }}>
      <CardLayout>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <UserAvatar link={user?.profile_picture?.file} />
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
              alignItems: "flex-end"
            }}
          >
            <Stack spacing={1}>
              <BaseText>{userName}</BaseText>
              <BaseText2>{user?.role?.name}</BaseText2>
            </Stack>

            <IconButton onClick={() => router.push(`/funnel/${user.id}`)}>
              <FilterIcon color="var(--mui-palette-primary-main)" />
            </IconButton>
          </Box>
        </Stack>
      </CardLayout>
    </Box>
  );
}

const permissions = ["full_sales_funnels_access", "manage_sales_funnels"];

export default function FunnelPage() {
  const { data: statusCountData } = useSalesFunnelStatusCount();
  const { data: users, fetch } = useUsersQuery(false);

  const statusOptions = useMemo(() => {
    if (!statusCountData) return [];

    return [
      { label: "Новые", value: "new", count: statusCountData.new_client || 0 },
      {
        label: "В обработке",
        value: "pending",
        count: statusCountData.in_progress || 0
      },
      {
        label: "Подготовка документов",
        value: "awaiting_documents",
        count: statusCountData.document_preparation || 0
      },
      {
        label: "Закрытие сделки",
        value: "done",
        count: statusCountData.deal_closing || 0
      }
    ];
  }, [statusCountData]);

  useEffect(() => {
    fetch({ exclude_clients: true, permission: permissions.join(",") });
  }, []);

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
        {users.map((user) => (
          <ManagerCard key={user.id} user={user} />
        ))}
      </Box>
    </Stack>
  );
}
