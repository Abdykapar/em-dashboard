/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import CompletionDate from "@/components/elements/CompletionDate";
import PaymentStatus from "@/components/elements/PaymentStatus";
import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText from "@/components/elements/Texts";
import UserInfoModal from "@/components/elements/UserInfoModal";
import DollarSignIcon from "@/components/icons/DollarSignIcon";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useClientsList } from "@/hooks/service/useClientsList";
import { paymentAmount } from "@/utils/helpers";
import { Box, Stack } from "@mui/material";
import React, { useCallback, useMemo, useState } from "react";

export default function MainUsersList() {
  const { data, count, isLoading, fetch } = useClientsList();
  const [show, setShow] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const today = new Date();
  const columns: DefaultTableColumnType[] = [
    { key: "name", title: "ФИО" },
    { key: "date", title: "Дата" },
    { key: "phone", title: "Номер" },
    { key: "payment", title: "Оплата" },
    { key: "status", title: "Статус" },
    { key: "ac", title: "" },
  ];
  const rows: any[] = useMemo(() => {
    return data.map((item) => ({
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
      ac: (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <NotificationIconV2 />
        </Box>
      ),
    }));
  }, [data]);

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1 });
    },
    [fetch]
  );

  const handleClick = useCallback((data: any) => {
    setShow(true);
    setSelectedUser(data);
  }, []);
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <DollarSignIcon />
            <BaseText>Оплата Клиентов</BaseText>
          </Box>

          <BaseText>{today.toLocaleDateString()}</BaseText>
        </Box>

        <DefaultTable
          rows={rows}
          columns={columns}
          isLoading={isLoading}
          handleClick={(row: DefaultTableRowType) => handleClick(row?.data)}
          paginationProps={{
            count: Math.ceil(count / 10),
            onChange: handlePagination,
          }}
        />
      </Stack>

      <UserInfoModal
        openModal={show}
        setOpenModal={setShow}
        data={selectedUser}
      />
    </CardLayout>
  );
}
