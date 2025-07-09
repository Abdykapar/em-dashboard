"use client";

import RowInfo from "@/components/elements/RowInfo";
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import { PaymentScheduleTable } from "../pages/client/PaymentScheduleCard";
import PrimaryButton from "./buttons/Buttons";
import MessagesIcon from "../icons/MessagesIcon";

const data = [
  { value1: "ФИО", value2: "Иманалиева A" },
  { value1: "кв2:", value2: "47кв2м" },
  { value1: "ID:", value2: "ID021236" },
  { value1: "мес. оплата:", value2: "+996 777 555 555" },
  { value1: "Номер:", value2: "68 000" },
  { value1: "Общая сумма:", value2: "1 500 000" },
  { value1: "В процентах", value2: "78%" },
  { value1: "Менеджер:", value2: "Иманалиев Б" },
  { value1: "Завершение:", value2: "02.08.2025" },
];

export default function UserInfoModal({
  openModal,
  setOpenModal,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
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
            }}
          >
            <Stack spacing={2}>
              <BigText>Информация</BigText>
              <RowInfo data={data} />
            </Stack>
            <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <PrimaryButton label='Напоминание' />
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
              <BaseText>08/13</BaseText>
            </Box>
            <PaymentScheduleTable />
          </Stack>
        </Box>
      </CardLayout>
    </TransitionModal>
  );
}
