"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useCallback, useMemo } from "react";
import CardLayout from "../layouts/CardLayout";
import { Box } from "@mui/material";
import PrimaryButton, { SecondaryButton } from "../elements/buttons/Buttons";
import { useActivityLogsList } from "@/hooks/service/useActivityLogsList";
import DefaultTable from "../elements/table/DefaultTable";
import { ActivityInterface } from "@/services/activity.service";

const columns = [
  { key: "name", title: "ФИО", width: "200px" },
  { key: "action", title: "Действия" },
  { key: "old", title: "Было", width: "200px" },
  { key: "new", title: "Стало", width: "200px" },
];

export default function JournalPage() {
  const { data, count, fetch } = useActivityLogsList();

  const rows = useMemo(
    () =>
      data?.map((log: ActivityInterface) => ({
        name: `${log?.user?.first_name} ${log?.user?.last_name}`,
        action: log.action,
      })) ?? [],
    [data],
  );

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ offset: (page - 1) * 20 });
    },
    [fetch],
  );

  const paginationProps = useMemo(
    () => ({
      count: Math.ceil(count / 10),
      onChange: handlePagination,
    }),
    [count, handlePagination],
  );

  return (
    <CardLayout>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          marginBottom: "1rem",
        }}
      >
        <Box sx={{ display: "flex", gap: "16px" }}>
          <PrimaryButton label="Активные" />
          <SecondaryButton label="Подозрительные" />
        </Box>
      </Box>
      <DefaultTable
        columns={columns}
        rows={rows}
        paginationProps={paginationProps}
      />
    </CardLayout>
  );
}
