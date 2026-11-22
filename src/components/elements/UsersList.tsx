/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText from "@/components/elements/Texts";
import DollarSignIcon from "@/components/icons/DollarSignIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { paymentAmount } from "@/utils/helpers";
import { Box, ButtonBase, PaginationProps, Stack } from "@mui/material";
import React, { useMemo } from "react";
import PaymentStatus from "./PaymentStatus";
import CompletionDate from "./CompletionDate";
import PeopleIcon from "../icons/PeopleIcon";

function SortArrows({ direction }: { direction: "asc" | "desc" | null }) {
  const color = (active: boolean) =>
    active ? "var(--mui-palette-text-primary)" : "var(--mui-palette-text-disabled)";
  return (
    <svg width={10} height={14} viewBox="0 0 10 14" fill="none">
      <path d="M5 0L10 5H0L5 0Z" fill={color(direction === "asc")} />
      <path d="M5 14L0 9H10L5 14Z" fill={color(direction === "desc")} />
    </svg>
  );
}

function SortableHeader({
  children,
  field,
  sort,
  onSort,
}: {
  children: React.ReactNode;
  field: string;
  sort?: string;
  onSort?: (sort: string) => void;
}) {
  const direction =
    sort === field ? "asc" : sort === `-${field}` ? "desc" : null;
  // none -> asc -> desc -> none
  const handleClick = () =>
    onSort?.(direction === null ? field : direction === "asc" ? `-${field}` : "");
  return (
    <ButtonBase
      onClick={handleClick}
      sx={{ gap: "0.5rem", font: "inherit", color: "inherit" }}
    >
      {children}
      <SortArrows direction={direction} />
    </ButtonBase>
  );
}

export default function UsersList({
  handleClick,
  data,
  isLoading,
  paginationProps,
  count,
  loadingType,
  sort,
  onSort,
}: {
  data?: any[];
  paginationProps?: PaginationProps;
  isLoading?: boolean;
  handleClick?: (r: DefaultTableRowType) => void;
  count?: number;
  loadingType?: string;
  sort?: string;
  onSort?: (sort: string) => void;
}) {
  const columns: DefaultTableColumnType[] = [
    { key: "name", title: "ФИО" },
    { key: "date", title: "Дата" },
    { key: "phone", title: "Номер" },
    {
      key: "payment",
      title: "Оплата",
      Wrapper: onSort
        ? ({ children }) => (
            <SortableHeader field="monthly_payment" sort={sort} onSort={onSort}>
              {children}
            </SortableHeader>
          )
        : null,
    },
    {
      key: "status",
      title: "Статус",
    },
    // { key: 'ac', title: '' }
  ];
  const rows: any = useMemo(() => {
    return data?.map((item) => ({
      id: item.id,
      name: item.full_name,
      date: <CompletionDate date={item.completion_date} />,
      phone: item.phone_numbers?.join(", "),
      payment: paymentAmount(item.monthly_payment),
      data: item,
      status: (
        <PaymentStatus
          status={item.payment_status}
          count={item.overdue_status_count}
        />
      ),
      // ac: (
      //   <Box sx={{ display: "flex", justifyContent: "center" }}>
      //     <NotificationIconV2 />
      //   </Box>
      // )
    }));
  }, [data]);
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}
        >
          <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <DollarSignIcon />
            <BaseText>Оплата Клиентов</BaseText>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <PeopleIcon />
            <span>{count}</span>
          </Box>
        </Box>
        <DefaultTable
          rows={rows}
          columns={columns}
          handleClick={handleClick}
          isLoading={isLoading}
          paginationProps={paginationProps}
          loadingType={loadingType}
        />
      </Stack>
    </CardLayout>
  );
}
