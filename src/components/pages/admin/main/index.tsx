/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import InfoCard from "@/components/elements/cards/InfoCard";
import { Box, Stack } from "@mui/material";
import React, { useCallback, useEffect, useMemo } from "react";
import AdminMain from "./AdminMain";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { accountStatus } from "@/services/user.service";

export default function Main() {
  const { data, fetch, count } = useUsersQuery();
  const [status, setStatus] = React.useState<string | null>(null);
  const [counts, setCounts] = React.useState<any>([]);

  const getStatusCounts = async () => {
    const counts = await accountStatus();
    const active = counts.statuses?.find((item: any) => item.status === "active")?.count || 0;
    const suspended = counts.statuses?.find((item: any) => item.status === "suspended")?.count || 0;
    const archived = counts.statuses?.find((item: any) => item.status === "archived")?.count || 0;
    setCounts({ ...counts, active, suspended, archived });
  };

  useEffect(() => {
    getStatusCounts();
  }, []);

  const handleStatusChange = useCallback(
    (status: string) => {
      setStatus(status);
      fetch({ status });
    },
    [fetch]
  );

  const fetchData = useCallback(() => {
    fetch({ status: status ?? "" });
    getStatusCounts();
  }, [fetch, status]);

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1 });
    },
    [fetch]
  );

  const paginationProps = useMemo(
    () => ({
      count: Math.ceil(count / 10),
      onChange: handlePagination
    }),
    [count, handlePagination]
  );

  return (
    <Stack spacing={3}>
      <Box sx={{ display: "flex", justifyContent: "flex-start", gap: "1rem" }}>
        <InfoCard
          active={status === "all" || status === null}
          handleClick={() => handleStatusChange("all")}
          status="Пользователи"
          count={counts.total || 0}
        />
        <InfoCard
          active={status === "active"}
          handleClick={() => handleStatusChange("active")}
          status="Активные"
          count={counts.active || 0}
        />
        <InfoCard
          active={status === "suspended"}
          handleClick={() => handleStatusChange("suspended")}
          status="Приостановленные"
          count={counts.suspended || 0}
        />
        <InfoCard
          active={status === "archived"}
          handleClick={() => handleStatusChange("archived")}
          status="Удаленные"
          count={counts.archived || 0}
        />
      </Box>

      <AdminMain data={data} fetch={fetchData} paginationProps={paginationProps} />
    </Stack>
  );
}
