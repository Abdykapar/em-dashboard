/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Box, Stack } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CardLayout from "@/components/layouts/CardLayout";
import SearchIcon from "@/components/icons/SearchIcon";
import { useRouter } from "next/navigation";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import { useClientsList } from "@/hooks/service/useClientsList";
import DefaultTable from "@/components/elements/table/DefaultTable";
import debounce from "lodash.debounce";
import PaymentStatus from "@/components/elements/PaymentStatus";
import SelectObjects from '@/components/elements/SelectObjects';
import { useSourceList } from "@/hooks/service/useSourceList";
import { BuildingInterface } from "@/services/building.service";

const columns = [
  { key: 'manager', title: 'Менеджер' },
  { key: 'phone', title: 'Номер' },
  { key: 'client', title: 'Клиент' },
  { key: 'email', title: 'Логин' },
  { key: 'status', title: 'Статус' }
];

export default function ClientListForm() {
  const router = useRouter();
  const { data, count, fetch, currentPage, isLoading } = useClientsList();
  const [search, setSearch] = useState('');
  const { data: sources } = useSourceList();
  const options = (sources ?? []) as BuildingInterface[];

  const rows = useMemo(() => {
    return data.map((item) => ({
      manager: item?.manager,
      phone: item.phone_numbers?.join(", "),
      client: item.full_name,
      email: item.email,
      id: item.id,
      status: (
        <PaymentStatus
          status={item.payment_status}
          count={item.overdue_status_count}
          frequency={item.payment_frequency}
        />
      )
    }));
  }, [data]);

  const handleClick = useCallback(
    (r: any) => {
      router.push(`/clients/main/${r.id}`);
    },
    [router]
  );

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1, search });
    },
    [fetch, search]
  );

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

  const handleSelectObject = useCallback(
    (building: any) => {
      fetch({ data_source: building?.id ?? '', page: 0, search });
    },
    [fetch, search]
  );

  return (
    <CardLayout>
      <Stack spacing={4}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem"
          }}
        >
          {/* <Box sx={{ display: 'flex', gap: '1rem' }}> */}
          {/* <PrimaryButton label="Все" /> */}
          <SelectObjects options={options} handleSelect={handleSelectObject} />
          {/* </Box> */}

          <BaseInputForm handleChange={handleSearch} placeholder="Кого ищите?" Icon={SearchIcon} />
        </Box>

        <DefaultTable
          columns={columns}
          rows={rows}
          isLoading={isLoading}
          handleClick={handleClick}
          paginationProps={{
            count: Math.ceil(count / 10),
            onChange: handlePagination,
            page: currentPage
          }}
        />
      </Stack>
    </CardLayout>
  );
}
