/* eslint-disable @typescript-eslint/no-explicit-any */
import FormikForm from "@/components/elements/forms/FormikForm";
import MainLayout from "@/components/layouts/MainLayout";
import { Stack } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import AccountingCards from "./AccountingCards";
import AccountingTabs from "./AccountingTabs";
import AccountingUsersList from "./AccountingUsersList";
import { Tab } from "@/components/elements/Tabs";
import { statusTabs } from '@/utils/contstants';
import { useClientsList } from '@/hooks/service/useClientsList';
import SelectObjects from '@/components/elements/SelectObjects';

export default function AccountingPage() {
  const [selectedTab, setSelectedTab] = useState<Tab>(statusTabs[0]);
  const { data, fetch, isLoading, count, currentPage } = useClientsList(false);
  const [search, setSearch] = useState('');
  const [dataSource, setDataSource] = useState('');

  useEffect(() => {
    fetch();
  }, []);

  const handleStatusChange = useCallback(
    (tab: Tab) => {
      setSelectedTab(tab);
      fetch({ status: tab.value, search, data_source: dataSource });
    },
    [fetch, search, dataSource]
  );

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({ page: page - 1, search, status: selectedTab.value, data_source: dataSource });
    },
    [fetch, search, selectedTab.value, dataSource]
  );

  const handleSelect = useCallback(
    (e: any) => {
      setDataSource(e ? e.id : '');
      fetch({ page: 0, search, status: selectedTab.value, data_source: e?.id });
    },
    [fetch, search, selectedTab.value]
  );

  const paginationProps = useMemo(
    () => ({
      count: Math.ceil(count / 10),
      onChange: handlePagination,
      page: currentPage
    }),
    [count, handlePagination, currentPage]
  );

  return (
    <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
      <MainLayout>
        <Stack spacing={2}>
          <SelectObjects handleSelect={handleSelect} />
          <AccountingCards />
          <AccountingTabs
            selectedTab={selectedTab}
            tabs={statusTabs}
            setSelectedTab={handleStatusChange}
            fetch={fetch}
            setSearch={setSearch}
            dataSource={dataSource}
          />
          <AccountingUsersList
            count={count}
            paginationProps={paginationProps}
            isLoading={isLoading}
            data={data}
          />
        </Stack>
      </MainLayout>
    </FormikForm>
  );
}
