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
import { useApartmentSales } from "@/hooks/service/useApartmentSales";
import { useExpectedPaid } from "@/hooks/service/useApartmentExpectedPaid";
import moment from "moment";

export default function AccountingPage() {
  const [selectedTab, setSelectedTab] = useState<Tab>(statusTabs[0]);
  const { data, fetch: fetchClients, isLoading, count, currentPage } = useClientsList(false);
  const [sort, setSort] = useState("");
  // keep the selected sort on every refetch (tabs, search, filters, pagination)
  const fetch = useCallback(
    (params?: Parameters<typeof fetchClients>[0]) => fetchClients({ sort, ...params }),
    [fetchClients, sort]
  );
  const { data: apartmentSales, fetch: fetchApartmentSales } = useApartmentSales(false);
  const { data: expectedPaid, fetch: fetchExpectedPaid } = useExpectedPaid(false);
  const [search, setSearch] = useState("");
  const [dataSource, setDataSource] = useState("");
  const { data: sources } = useSourceList();
  const options = (sources ?? []) as BuildingInterface[];

  const currentDate = new Date();
  const startOfMonth = moment(currentDate).startOf("month").format("YYYY-MM-DD");
  const endOfMonth = moment(currentDate).endOf("month").format("YYYY-MM-DD");

  useEffect(() => {
    fetch();
    fetchApartmentSales();

    fetchExpectedPaid({
      data_source_id: dataSource,
      start_date: startOfMonth,
      end_date: endOfMonth
    });
  }, []);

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
      fetchExpectedPaid({
        data_source_id: e?.id,
        start_date: startOfMonth,
        end_date: endOfMonth
      });
      fetchApartmentSales({ data_source_id: e?.id });
    },
    [endOfMonth, fetch, fetchApartmentSales, fetchExpectedPaid, search, selectedTab.value, startOfMonth]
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

  const handleSort = useCallback(
    (nextSort: string) => {
      setSort(nextSort);
      fetch({ page: 0, search, status: selectedTab.value, data_source: dataSource, sort: nextSort });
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
          <AccountingCards
            expectedPaid={expectedPaid?.data?.expected_total ?? 0}
            totalPaid={expectedPaid?.data?.paid_total ?? 0}
            totalClients={count}
            totalSold={apartmentSales?.total_sold ?? 0}
            currentMonth={currentDate.getMonth() + 1}
          />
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
            sort={sort}
            onSort={handleSort}
          />
        </Stack>
      </MainLayout>
    </FormikForm>
  );
}
