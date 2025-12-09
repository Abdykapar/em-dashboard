"use client";

import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText from "@/components/elements/Texts";
import DollarSignIcon from "@/components/icons/DollarSignIcon";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { PAYMENT_STATUSES } from "@/utils/contstants";
import { Box, Chip, PaginationProps, Stack } from "@mui/material";
import React, { useMemo } from "react";
import TableSkeleton from "./skeletons/TableSkeleton";

export default function UsersList({
  handleClick,
  data,
  isLoading,
  paginationProps,
}: {
  data?: any[];
  paginationProps?: PaginationProps;
  isLoading?: boolean;
  handleClick?: (r: DefaultTableRowType) => void;
}) {
  const columns: DefaultTableColumnType[] = [
    { key: "name", title: "ФИО" },
    { key: "date", title: "Дата" },
    { key: "phone", title: "Номер" },
    { key: "payment", title: "Оплата" },
    { key: "status", title: "Статус" },
    { key: "ac", title: "" },
  ];
  const rows: any = useMemo(() => {
    return data?.map((item) => ({
      id: item.id,
      name: item.full_name,
      date: item.completion_date,
      phone: item.phone_numbers?.join(", "),
      payment: item.monthly_payment ? `${item.monthly_payment} сом` : "0 сом",
      data: item,
      status:
        item.payment_status === PAYMENT_STATUSES.PAID ? (
          <Chip
            label="Оплачено"
            size="small"
            color="success"
            sx={{ fontSize: "0.75rem", fontWeight: 500 }}
          />
        ) : item.payment_status === PAYMENT_STATUSES.PARTIAL ? (
          <Chip
            label="Частично оплачено"
            size="small"
            color="secondary"
            sx={{ fontSize: "0.75rem", fontWeight: 500 }}
          />
        ) : item.payment_status === PAYMENT_STATUSES.OVERDUE ? (
          <Chip
            label={`Просрочено +${item.overdue_status_count}`}
            size="small"
            color="error"
            sx={{ fontSize: "0.75rem", fontWeight: 500 }}
          />
        ) : item.payment_status === PAYMENT_STATUSES.OVERPAYMENT ? (
          <Chip
            label="Переплата"
            size="small"
            color="info"
            sx={{ fontSize: "0.75rem", fontWeight: 500 }}
          />
        ) : item.payment_status === PAYMENT_STATUSES.UNPAID ? (
          <Chip
            label="Не оплачено"
            size="small"
            color="default"
            sx={{ fontSize: "0.75rem", fontWeight: 500 }}
          />
        ) : (
          item.payment_status
        ),
      ac: (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <NotificationIconV2 />
        </Box>
      ),
    }));
  }, [data]);
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <DollarSignIcon />
          <BaseText>Оплата Клиентов</BaseText>
        </Box>

        {isLoading ? (
          <TableSkeleton />
        ) : (
          <DefaultTable
            rows={rows}
            columns={columns}
            handleClick={handleClick}
            paginationProps={paginationProps}
          />
        )}
      </Stack>
    </CardLayout>
  );
}
