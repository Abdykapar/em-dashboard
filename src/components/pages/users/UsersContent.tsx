"use client";

import GeneralInfoCard from "@/components/elements/cards/GeneralInfoCard";
import InputForm from "@/components/elements/forms/InputForm";
import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import ExcelIcon from "@/components/icons/ExcelIcon";
import Profile2UserIcon from "@/components/icons/Profile2UserIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import UsersListSlider from "@/components/elements/UsersListSlider";
import { useAppSelector } from "@/store/hooks";

const columns: DefaultTableColumnType[] = [
  { key: "name", title: "ФИО" },
  { key: "p", title: "Обащая сумма" },
  { key: "d", title: "Эжемесячно" },
  { key: "n", title: "кв2м" },
  { key: "s", title: "ID" },
];
const rows: DefaultTableRowType[] = [
  {
    name: "Анна Де Армас",
    p: "1 500 000 сом",
    d: "68 000 сом",
    n: "57кв2м",
    s: "ID022545",
  },
  {
    name: "Анна Де Армас",
    p: "1 500 000 сом",
    d: "68 000 сом",
    n: "57кв2м",
    s: "ID022545",
  },
  {
    name: "Анна Де Армас",
    p: "1 500 000 сом",
    d: "68 000 сом",
    n: "57кв2м",
    s: "ID022545",
  },
];

function ContentHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
      }}
    >
      <GeneralInfoCard
        Icon={<WalletIcon />}
        title='Поступление'
        mainText='4 000 000 сом'
        date='Обновлен: 14:45 10.02.2025'
      />
      <GeneralInfoCard
        Icon={<Profile2UserIcon color='var(--mui-palette-text-secondary)' />}
        title='Общие клиенты'
        mainText='415'
        date='Обновлен: 14:45 10.02.2025'
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <InputForm Icon={SearchIcon} placeholder='Кого ищите?' />
        <IconButton>
          <ExcelIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

export default function UsersContent() {
  const [show, setShow] = useState(false);
  const { menu } = useAppSelector((state) => state.pages.usersPage);

  return (
    <>
      <CardLayout>
        <Stack spacing={3}>
          <ContentHeader />

          {menu === "row" ? (
            <DefaultTable
              rows={rows}
              columns={columns}
              handleClick={() => setShow(true)}
            />
          ) : (
            <UsersListSlider handleClick={() => setShow(true)} />
          )}
        </Stack>
      </CardLayout>
      <UserInfoModal openModal={show} setOpenModal={setShow} />
    </>
  );
}
