"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useCallback, useMemo } from "react";
import CardLayout from "../layouts/CardLayout";
import { useActivityLogsList } from "@/hooks/service/useActivityLogsList";
import DefaultTable from "../elements/table/DefaultTable";
import {
  ActivityInterface,
  activityActionColor as actionColor,
  activityActionNames as actionNames,
  activitySectionNames as sectionNames,
} from "@/services/activity.service";
import { formatDate } from "@/utils/helpers";
import { Chip } from "@mui/material";

const columns = [
  { key: "name", title: "ФИО", width: "200px" },
  { key: "action", title: "Действия" },
  { key: "record", title: "Запись", width: "200px" },
  { key: "section", title: "Раздел", width: "200px" },
  { key: "time", title: "Время", width: "200px" }
];

export default function JournalPage() {
  const { data, count, fetch } = useActivityLogsList();

  const rows = useMemo(
    () =>
      data?.map((log: ActivityInterface) => ({
        name: `${log?.user?.first_name} ${log?.user?.last_name}`,
        action: <Chip label={actionNames[log.action]} color={actionColor[log.action]} />,
        record: log.object_repr,
        section: sectionNames[log.content_type],
        time: formatDate(log.timestamp)
      })) ?? [],
    [data]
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
      <DefaultTable columns={columns} rows={rows} paginationProps={paginationProps} />
    </CardLayout>
  );
}
