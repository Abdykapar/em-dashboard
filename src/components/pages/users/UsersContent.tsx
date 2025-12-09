/* eslint-disable @typescript-eslint/no-explicit-any */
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
import React, { useCallback, useMemo, useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import UsersListSlider from "@/components/elements/UsersListSlider";
import { useAppSelector } from "@/store/hooks";

const columns: DefaultTableColumnType[] = [
  { key: "full_name", title: "ФИО" },
  { key: "total_amount", title: "Обащая сумма" },
  { key: "monthly_payment", title: "Эжемесячно" },
  { key: "square_meters", title: "кв2м" },
];

function ContentHeader({ count }: { count?: number }) {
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
        title="Поступление"
        mainText="4 000 000 сом"
        date="Обновлен: 14:45 10.02.2025"
      />
      <GeneralInfoCard
        Icon={<Profile2UserIcon color="var(--mui-palette-text-secondary)" />}
        title="Общие клиенты"
        mainText={count ?? "0"}
        date="Обновлен: 14:45 10.02.2025"
      />

      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <InputForm Icon={SearchIcon} placeholder="Кого ищите?" />
        <IconButton>
          <ExcelIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

export default function UsersContent({
  data,
  count,
  handlePagination,
}: {
  data?: any;
  count?: number;
  handlePagination: (e: any, page: number) => void;
}) {
  const [show, setShow] = useState(false);
  const { menu } = useAppSelector((state) => state.pages.usersPage);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const rows: DefaultTableRowType[] = useMemo(() => {
    return data.map((item: any) => ({
      full_name: item.full_name,
      total_amount: `${item.total_amount} сом`,
      monthly_payment: `${item.monthly_payment} сом`,
      square_meters: `${item.square_meters} кв2м`,
      data: item,
    }));
  }, [data]);

  const handleClick = useCallback((data: any) => {
    setShow(true);
    setSelectedUser(data);
  }, []);

  return (
    <>
      <CardLayout>
        <Stack spacing={3}>
          <ContentHeader count={count} />

          {menu === "row" ? (
            <DefaultTable
              rows={rows}
              columns={columns}
              handleClick={(row: DefaultTableRowType) => handleClick(row?.data)}
              paginationProps={{
                count: Math.ceil((count ?? 1) / 10),
                onChange: handlePagination,
              }}
            />
          ) : (
            <UsersListSlider data={data} handleClick={handleClick} />
          )}
        </Stack>
      </CardLayout>
      <UserInfoModal
        openModal={show}
        setOpenModal={setShow}
        data={selectedUser}
      />
    </>
  );
}
