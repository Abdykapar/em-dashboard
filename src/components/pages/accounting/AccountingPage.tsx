/* eslint-disable @typescript-eslint/no-explicit-any */
import FormikForm from "@/components/elements/forms/FormikForm";
import MainLayout from "@/components/layouts/MainLayout";
import { Stack } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import AccountingCards from './AccountingCards';
import AccountingTabs from './AccountingTabs';
import AccountingUsersList from './AccountingUsersList';
import { Tab } from '@/components/elements/Tabs';
import { statusTabs } from '@/utils/contstants';
import { useClientsList } from '@/hooks/service/useClientsList';
import SelectObjects from '@/components/elements/SelectObjects';
import { useSourceList } from "@/hooks/service/useSourceList";
import { BuildingInterface } from "@/services/building.service";

export default function AccountingPage() {
  const [selectedTab, setSelectedTab] = useState<Tab>(statusTabs[0]);
  const { data, fetch, isLoading, count, currentPage } = useClientsList(false);
  const [search, setSearch] = useState("");
  const [dataSource, setDataSource] = useState("");
  // const isFetchingRef = useRef(false);
  const { data: sources } = useSourceList();
  const options = (sources ?? []) as BuildingInterface[];

  useEffect(() => {
    fetch();
  }, []);
  // useEffect(() => {
  //   if (!isLoading) {
  //     isFetchingRef.current = false;
  //   }
  // }, [isLoading]);

  // const loadMore = useCallback(() => {
  //   if (isLoading || isFetchingRef.current) return;
  //   if (!count || data.length >= count) return;
  //   isFetchingRef.current = true;
  //   fetch({ page: currentPage, search, status: selectedTab.value, data_source: dataSource, append: true });
  // }, [count, currentPage, data.length, dataSource, fetch, isLoading, search, selectedTab.value]);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const scrollTop = window.scrollY;
  //     const windowHeight = window.innerHeight;
  //     const fullHeight = document.documentElement.scrollHeight;

  //     if (windowHeight + scrollTop >= fullHeight - 200) {
  //       loadMore();
  //     }
  //   };

  //   window.addEventListener('scroll', handleScroll, { passive: true });
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, [loadMore]);

  const handleStatusChange = useCallback(
    (tab: Tab) => {
      setSelectedTab(tab);
      fetch({ status: tab.value, search, data_source: dataSource });
    },
    [fetch, search, dataSource]
  );

  const handleSelect = useCallback(
    (e: any) => {
      setDataSource(e ? e.id : "");
      fetch({ page: 0, search, status: selectedTab.value, data_source: e?.id });
    },
    [fetch, search, selectedTab.value]
  );

  const handlePagination = useCallback(
    (e: any, page: number) => {
      fetch({
        page: page - 1,
        search,
        status: selectedTab.value,
        data_source: dataSource
      });
    },
    [dataSource, fetch, search, selectedTab.value]
  );

  const paginationProps = useMemo(
    () => ({
      count: Math.ceil((count ?? 0) / 50),
      onChange: handlePagination,
      page: currentPage
    }),
    [count, currentPage, handlePagination]
  );

  return (
    <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
      <MainLayout>
        <Stack spacing={2}>
          <SelectObjects handleSelect={handleSelect} options={options} />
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
            isLoading={isLoading}
            paginationProps={paginationProps}
            count={count}
            data={data}
          />
        </Stack>
      </MainLayout>
    </FormikForm>
  );
}
