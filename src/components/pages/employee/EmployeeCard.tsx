/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import DefaultTable, {
  DefaultTableColumnType,
  DefaultTableRowType,
} from "@/components/elements/table/DefaultTable";
import { UserAvatarMedium } from "@/components/elements/UserAvatar";
import UserRating from "@/components/elements/UserRating";
import Profile2UserIcon from "@/components/icons/Profile2UserIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import WalletIcon from "@/components/icons/WalletIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React, { useCallback, useMemo, useState } from "react";
import EmployeeInfoModal from "./EmployeeInfoModal";
import GeneralInfoCard from "@/components/elements/cards/GeneralInfoCard";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { UserInterface } from "@/services/user.service";
import { useEmployeeStats } from "@/hooks/service/useEmployeeStats";
import { paymentAmount } from "@/utils/helpers";
import useSearchHook from "@/hooks/useSearchHook";

const columns: DefaultTableColumnType[] = [
  { key: "full_name", title: "ФИО" },
  { key: "role", title: "Должность" },
  { key: "payment", title: "Заработная плата" }
  // { key: "id", title: "ID" },
  // { key: "rating", title: "Оценка" },
];

export default function EmployeeCard() {
  const { data, count, fetch } = useUsersQuery();
  const { data: employeeStats } = useEmployeeStats(true);
  const [show, setShow] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserInterface | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { debouncedRef } = useSearchHook(fetch);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
      setPage(1);
      debouncedRef.current({ search: e.target.value, page: 0 });
    },
    [debouncedRef],
  );

  const rows: any[] = useMemo(() => {
    return (data || []).map((user) => ({
      id: "",
      full_name: (
        <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <UserAvatarMedium title={`${user.first_name} ${user.last_name}`} />
        </Box>
      ),
      role: user.role?.name,
      payment: "",
      rating: <UserRating title={0} />,
      data: user,
    }));
  }, [data]);

  const handleSelect = useCallback((row: DefaultTableRowType) => {
    setSelectedUser(row.data as object as UserInterface);
    setShow(true);
  }, []);

  const handlePagination = useCallback(
    (e: any, page: number) => {
      setPage(page);
      fetch({ page: page - 1, search });
    },
    [fetch, search],
  );

  return (
    <>
      <CardLayout>
        <Stack spacing={2}>
          <Stack
            sx={{
              flexDirection: "row",
              gap: "2rem",
              justifyContent: "space-between"
            }}
          >
            <GeneralInfoCard
              Icon={<WalletIcon />}
              title="Зарплата"
              mainText={paymentAmount(employeeStats?.sum_of_salaries)}
              date=""
            />
            <GeneralInfoCard
              Icon={<Profile2UserIcon color="var(--mui-palette-text-secondary)" />}
              title="Сотрудники"
              mainText={employeeStats?.total_employees ?? count}
              date=""
            />

            <BaseInputForm
              Icon={SearchIcon}
              placeholder="Кого ищите?"
              value={search}
              handleChange={handleSearch}
            />

            {/* <Box sx={{ display: "flex", alignItems: "flex-start" }}>
              <IconButton>
                <SendArrowIcon />
              </IconButton>
              <IconButton>
                <ReceivedArrowIcon />
              </IconButton>
            </Box> */}
          </Stack>

          <DefaultTable
            rows={rows}
            columns={columns}
            handleClick={handleSelect}
            paginationProps={{
              count: Math.ceil(count / 10),
              page,
              onChange: handlePagination
            }}
          />
        </Stack>
      </CardLayout>

      <EmployeeInfoModal data={selectedUser} openModal={show} setOpenModal={setShow} />
    </>
  );
}
