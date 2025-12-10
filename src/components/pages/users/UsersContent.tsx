/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import GeneralInfoCard from "@/components/elements/cards/GeneralInfoCard";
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
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import UsersListSlider from "@/components/elements/UsersListSlider";
import { useAppSelector } from "@/store/hooks";
import debounce from "lodash.debounce";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import { paymentAmount } from "@/utils/helpers";

const columns: DefaultTableColumnType[] = [
  { key: "full_name", title: "ФИО" },
  { key: "total_amount", title: "Обащая сумма" },
  { key: "monthly_payment", title: "Эжемесячно" },
  { key: "square_meters", title: "кв2м" },
];

function ContentHeader({
  count,
  fetch,
  setSearch,
}: {
  count?: number;
  fetch: (data: any) => void;
  setSearch: (data: string) => void;
}) {
  const fetchRef = useRef(fetch);

  useEffect(() => {
    fetchRef.current = fetch;
  }, [fetch]);

  // create debounced fn once
  const debouncedRef = useRef(
    debounce((value: string) => {
      fetchRef.current?.({ search: value, page: 0 });
    }, 500)
  );

  useEffect(() => {
    return () => {
      debouncedRef.current.cancel();
    };
  }, []);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value);
      debouncedRef.current(e.target.value);
    },
    [setSearch]
  );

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
        <BaseInputForm
          handleChange={handleSearch}
          Icon={SearchIcon}
          placeholder="Кого ищите?"
        />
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
  isLoading,
  fetch,
  currentPage,
}: {
  data?: any;
  count?: number;
  isLoading?: boolean;
  fetch: (data: any) => void;
  currentPage: number;
}) {
  const [show, setShow] = useState(false);
  const { menu } = useAppSelector((state) => state.pages.usersPage);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [search, setSearch] = useState("");

  const rows: DefaultTableRowType[] = useMemo(() => {
    return data.map((item: any) => ({
      full_name: item.full_name,
      total_amount: paymentAmount(item.total_amount),
      monthly_payment: paymentAmount(item.monthly_payment),
      square_meters: `${item.square_meters} кв2м`,
      data: item,
    }));
  }, [data]);

  const handleClick = useCallback((data: any) => {
    setShow(true);
    setSelectedUser(data);
  }, []);

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1, search });
    },
    [fetch, search]
  );

  const paginationProps = useMemo(
    () => ({
      count: Math.ceil((count ?? 1) / 10),
      onChange: handlePagination,
      page: currentPage,
    }),
    [count, currentPage, handlePagination]
  );

  return (
    <>
      <CardLayout>
        <Stack spacing={3}>
          <ContentHeader fetch={fetch} count={count} setSearch={setSearch} />

          {menu === "row" ? (
            <DefaultTable
              rows={rows}
              columns={columns}
              isLoading={isLoading}
              handleClick={(row: DefaultTableRowType) => handleClick(row?.data)}
              paginationProps={paginationProps}
            />
          ) : (
            <UsersListSlider
              paginationProps={paginationProps}
              data={data}
              handleClick={handleClick}
            />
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
