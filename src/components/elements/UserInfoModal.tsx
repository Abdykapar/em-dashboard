/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import RowInfo from "@/components/elements/RowInfo";
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useEffect, useMemo } from "react";
import { PaymentScheduleTable } from "../pages/client/PaymentScheduleCard";
import PrimaryButton from "./buttons/Buttons";
import MessagesIcon from "../icons/MessagesIcon";
import { useClientQuery } from "@/hooks/service/useClientQuery";
import PaymentScheduleSkeleton from "./skeletons/PaymentScheduleSkeleton";
import { paymentAmount } from '@/utils/helpers';

export default function UserInfoModal({
  openModal,
  setOpenModal,
  data: client,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data?: any;
}) {
  const { data, fetch, isLoading } = useClientQuery(client?.id, false);

  useEffect(() => {
    if (client?.id) {
      fetch(client.id);
    }
  }, [client]);

  const clientInfo = useMemo(() => {
    const totalPaid =
      data?.payment_schedules.reduce(
        (acc: number, schedule: any) =>
          acc + Number(schedule.amount_expense ?? 0),
        0
      ) ?? 0;

    const percentagePaid = data?.total_amount
      ? Math.min((totalPaid / data.total_amount) * 100, 100).toFixed(2) + "%"
      : "0%";
    return [
      { value1: 'ФИО', value2: client?.full_name },
      { value1: 'кв2:', value2: `${client?.square_meters} кв2м` },
      { value1: 'мес. оплата:', value2: paymentAmount(client?.monthly_payment) },
      { value1: 'Номер:', value2: client?.phone_numbers?.join(', ') },
      { value1: 'Общая сумма:', value2: paymentAmount(client?.total_amount) },
      { value1: 'В процентах', value2: percentagePaid },
      { value1: 'Менеджер:', value2: client?.manager },
      { value1: 'Завершение:', value2: client?.completion_date }
    ];
  }, [
    client?.completion_date,
    client?.full_name,
    client?.manager,
    client?.monthly_payment,
    client?.phone_numbers,
    client?.square_meters,
    client?.total_amount,
    data?.payment_schedules,
    data?.total_amount,
  ]);

  const totalPaidItems = useMemo(() => {
    if (!data?.payment_schedules) return 0;
    return data.payment_schedules.reduce(
      (acc: number, schedule: any) =>
        acc + (schedule.status === "paid" ? 1 : 0),
      0
    );
  }, [data]);

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      {isLoading ? (
        <PaymentScheduleSkeleton />
      ) : (
        <CardLayout>
          <Box
            sx={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "1fr 1fr",
              width: "60vw",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <Stack spacing={2}>
                <BigText>Информация</BigText>
                <RowInfo data={clientInfo} />
              </Stack>
              <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <PrimaryButton label="Напоминание" />
                <IconButton>
                  <MessagesIcon />
                </IconButton>
              </Box>
            </Box>
            <Stack spacing={2}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <BigText>График оплаты</BigText>
                <BaseText>
                  {totalPaidItems}/{data?.payment_schedules?.length ?? 0}
                </BaseText>
              </Box>
              <PaymentScheduleTable paymentSchedule={data?.payment_schedules} />
            </Stack>
          </Box>
        </CardLayout>
      )}
    </TransitionModal>
  );
}
