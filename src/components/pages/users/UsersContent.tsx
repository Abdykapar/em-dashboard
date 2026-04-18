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
import React, { useCallback, useContext, useMemo, useState } from "react";
import UserInfoModal from "@/components/elements/UserInfoModal";
import UsersListSlider from "@/components/elements/UsersListSlider";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import { paymentAmount } from "@/utils/helpers";
import SinglePageContext from "@/utils/context/SinglePageContext";
import SortIcon from "@/components/icons/SortIcon";
import useSearchHook from "@/hooks/useSearchHook";

function ContentHeader({ count }: { count?: number }) {
  const context = useContext(SinglePageContext);
  const { value, setValue } = context ?? {};
  const fetchSearchFunc = (params: any) =>
    value?.fetch({ data_source: value?.data_source, ...params });
  const { debouncedRef } = useSearchHook(fetchSearchFunc);

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue?.({ ...value, search: e.target.value });
      debouncedRef.current({ search: e.target.value, page: 0 });
    },
    [debouncedRef, setValue, value],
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

function Wrapper({
  children,
  onSort,
  field,
  currentSort,
}: {
  children: React.ReactNode;
  onSort?: (sort: string) => void;
  field: string;
  currentSort: string;
}) {
  const handleSort = () => {
    const generatedSort =
      currentSort === field
        ? `-${field}`
        : currentSort === `-${field}`
          ? field
          : field;
    onSort?.(generatedSort);
  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        gap: "0.5rem",
        alignItems: "center",
      }}
    >
      {children}
      <IconButton onClick={handleSort}>
        <SortIcon />
      </IconButton>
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
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};
  const [sort, setSort] = useState<string>("");

  const fetchData = useCallback(
    (sort: any) => {
      if (sort)
        fetch({
          data_source: value?.data_source,
          search: value?.search,
          status: value?.status?.value,
          sort
        });
    },
    [fetch, value]
  );

  // const isFetchingRef = useRef(false);
  // const hasMoreRef = useRef(true);
  // const prevDataLengthRef = useRef(0);
  // useEffect(() => {
  //   if (!isLoading) {
  //     if (isFetchingRef.current && data.length === prevDataLengthRef.current) {
  //       hasMoreRef.current = false;
  //     }
  //     isFetchingRef.current = false;
  //     prevDataLengthRef.current = data.length;
  //   }
  // }, [data.length, isLoading]);

  // useEffect(() => {
  //   if (typeof count === "number") {
  //     hasMoreRef.current = data.length < count;
  //   }
  // }, [count, data.length]);

  // const loadMore = useCallback(() => {
  //   if (isLoading || isFetchingRef.current || !hasMoreRef.current) return;
  //   if (typeof count === "number" && data.length >= count) {
  //     hasMoreRef.current = false;
  //     return;
  //   }
  //   isFetchingRef.current = true;
  //   fetch({
  //     data_source: value?.data_source,
  //     search: value?.search,
  //     status: value?.status?.value,
  //     sort: value?.sort,
  //     append: true,
  //   });
  // }, [
  //   count,
  //   data.length,
  //   fetch,
  //   isLoading,
  //   value?.data_source,
  //   value?.search,
  //   value?.sort,
  //   value?.status?.value,
  // ]);

  const tableLoadingType = isLoading ? "progress" : "none";

  // useEffect(() => {
  //   if (isLoading) return;
  //   const fullHeight = document.documentElement.scrollHeight;
  //   const windowHeight = window.innerHeight;
  //   if (windowHeight >= fullHeight - 50) {
  //     loadMore();
  //   }
  // }, [data.length, isLoading, loadMore]);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const scrollTop = window.scrollY;
  //     const windowHeight = window.innerHeight;
  //     const fullHeight = document.documentElement.scrollHeight;

  //     if (windowHeight + scrollTop >= fullHeight - 200) {
  //       loadMore();
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll, { passive: true });
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, [loadMore]);

  const handleSort = useCallback(
    (nextSort: string) => {
      setSort(nextSort);
      fetchData(nextSort);
    },
    [fetchData]
  );

  const columns: DefaultTableColumnType[] = [
    { key: "full_name", title: "ФИО" },
    {
      key: "total_amount",
      title: "Обащая сумма",
      Wrapper: ({ children }) => (
        <Wrapper onSort={handleSort} field="total_amount" currentSort={sort}>
          {children}
        </Wrapper>
      )
    },
    {
      key: "monthly_payment",
      title: "Эжемесячно",
      Wrapper: ({ children }) => (
        <Wrapper onSort={handleSort} field="monthly_payment" currentSort={sort}>
          {children}
        </Wrapper>
      )
    },
    { key: "square_meters", title: "кв2м" }
  ];

  const rows: DefaultTableRowType[] = useMemo(() => {
    return data.map((item: any) => ({
      full_name: item.full_name,
      total_amount: paymentAmount(item.total_amount),
      monthly_payment: paymentAmount(item.monthly_payment),
      square_meters: `${item.square_meters} кв2м`,
      data: item
    }));
  }, [data]);

  const handleClick = useCallback((data: any) => {
    setShow(true);
    setSelectedUser(data);
  }, []);

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({
        page: page - 1,
        search: value?.search,
        data_source: value?.data_source,
        status: value?.status?.value,
        sort: value?.sort
      });
    },
    [fetch, value?.data_source, value?.search, value?.sort, value?.status?.value]
  );

  return (
    <>
      <CardLayout>
        <Stack spacing={3}>
          <ContentHeader count={count} />

          {value?.view?.value === "row" ? (
            <DefaultTable
              rows={rows}
              columns={columns}
              isLoading={isLoading}
              handleClick={(row: DefaultTableRowType) => handleClick(row?.data)}
              loadingType={tableLoadingType}
              paginationProps={{
                count: Math.ceil((count ?? 0) / 10),
                onChange: handlePagination,
                page: currentPage
              }}
            />
          ) : (
            <UsersListSlider
              isLoading={isLoading}
              data={data}
              handleClick={handleClick}
              paginationProps={{
                count: Math.ceil((count ?? 0) / 10),
                onChange: handlePagination,
                page: currentPage
              }}
            />
          )}
        </Stack>
      </CardLayout>
      <UserInfoModal openModal={show} setOpenModal={setShow} data={selectedUser} />
    </>
  );
}
