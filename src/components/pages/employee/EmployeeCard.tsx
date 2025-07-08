"use client";

import InputForm from "@/components/elements/forms/InputForm";
import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import BaseText, { BaseText2, BigText } from "@/components/elements/Texts";
import { UserAvatarMedium } from "@/components/elements/UserAvatar";
import UserRating from "@/components/elements/UserRating";
import Profile2UserIcon from "@/components/icons/Profile2UserIcon";
import ReceivedArrowIcon from "@/components/icons/ReceivedArrowIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import SendArrowIcon from "@/components/icons/SendArrowIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React, { ReactNode, useState } from "react";
import EmployeeInfoModal from "./EmployeeInfoModal";

const columns: DefaultTableColumnType[] = [
  { key: "name", title: "ФИО" },
  { key: "p", title: "Должность" },
  { key: "d", title: "Заработная плата" },
  { key: "n", title: "ID" },
  { key: "s", title: "Оценка" },
];
const rows: DefaultTableRowType[] = [
  {
    name: <UserAvatarMedium title='Иманалиева А' />,
    p: "Менеджер продаж",
    d: "68 000 сом",
    n: "ID 024568",
    s: <UserRating title='8.5' />,
  },
  {
    name: <UserAvatarMedium title='Иманалиева А' />,
    p: "Менеджер продаж",
    d: "68 000 сом",
    n: "ID 024568",
    s: <UserRating title='8.5' />,
  },
  {
    name: <UserAvatarMedium title='Иманалиева А' />,
    p: "Менеджер продаж",
    d: "68 000 сом",
    n: "ID 024568",
    s: <UserRating title='8.5' />,
  },
];

function EmployeeInfoItem({
  Icon,
  title,
  mainText,
  extra,
  date,
}: {
  Icon: ReactNode;
  title: string;
  mainText: string;
  extra?: string;
  date: string;
}) {
  return (
    <Box sx={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {Icon}
        <BaseText>{title}</BaseText>
      </Box>

      <Stack spacing={1}>
        <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <BigText color='var(--mui-palette-text4-main)'>{mainText}</BigText>
          {extra && (
            <Box
              sx={{
                backgroundColor: "var(--mui-palette-grey-200)",
                padding: "4px 8px",
                color: "var(--mui-palette-warning-main)",
                borderRadius: "8px",
              }}
            >
              {extra}
            </Box>
          )}
        </Box>

        <BaseText2>{date}</BaseText2>
      </Stack>
    </Box>
  );
}

export default function EmployeeCard() {
  const [show, setShow] = useState(false);
  return (
    <>
      <CardLayout>
        <Stack spacing={2}>
          <Stack
            sx={{
              flexDirection: "row",
              gap: "2rem",
              justifyContent: "space-between",
            }}
          >
            <EmployeeInfoItem
              Icon={<WalletIcon />}
              title='Зарплата'
              mainText='4 000 000 сом'
              extra='32%'
              date='Обновлен: 14:45 10.02.2025'
            />
            <EmployeeInfoItem
              Icon={
                <Profile2UserIcon color='var(--mui-palette-text-secondary)' />
              }
              title='Сотрудники'
              mainText='65 Сотрудников'
              date='Обновлен: 14:45 10.02.2025'
            />

            <InputForm Icon={SearchIcon} placeholder='Кого ищите?' />

            <Box sx={{ display: "flex", alignItems: "flex-start" }}>
              <IconButton>
                <SendArrowIcon />
              </IconButton>
              <IconButton>
                <ReceivedArrowIcon />
              </IconButton>
            </Box>
          </Stack>

          <DefaultTable
            rows={rows}
            columns={columns}
            handleClick={() => setShow(true)}
          />
        </Stack>
      </CardLayout>

      <EmployeeInfoModal openModal={show} setOpenModal={setShow} />
    </>
  );
}
