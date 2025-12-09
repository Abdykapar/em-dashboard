/* eslint-disable @typescript-eslint/no-explicit-any */
import FormikForm from '@/components/elements/forms/FormikForm';
import MainLayout from '@/components/layouts/MainLayout';
import { Stack } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import AccountingCards from './AccountingCards';
import AccountingTabs from './AccountingTabs';
import AccountingUsersList from './AccountingUsersList';
import { Tab } from '@/components/elements/Tabs';
import { PAYMENT_STATUSES } from '@/utils/contstants';
import { useClientsList } from '@/hooks/service/useClientsList';

const tabs = [
  { name: 'Просроченные', value: PAYMENT_STATUSES.OVERDUE },
  { name: 'Оплачено', value: PAYMENT_STATUSES.PAID },
  { name: 'Частично', value: PAYMENT_STATUSES.PARTIAL },
  { name: 'Переплата', value: PAYMENT_STATUSES.OVERPAYMENT }
];

export default function AccountingPage() {
  const [selectedTab, setSelectedTab] = useState<Tab>(tabs[0]);
  const { data, fetch, isLoading, count } = useClientsList(false);

  useEffect(() => {
    fetch({ status: PAYMENT_STATUSES.OVERDUE });
  }, []);

  const handleStatusChange = useCallback(
    (tab: Tab) => {
      setSelectedTab(tab);
      fetch({ status: tab.value });
    },
    [fetch]
  );

  const handlePagination = useCallback((e: any, page: number) => {
    fetch({ page: page - 1 });
  }, []);

  return (
    <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
      <MainLayout>
        <Stack spacing={2}>
          <AccountingCards />
          <AccountingTabs
            selectedTab={selectedTab}
            tabs={tabs}
            setSelectedTab={handleStatusChange}
            fetch={fetch}
          />
          <AccountingUsersList
            paginationProps={{
              count: Math.ceil(count / 10),
              onChange: handlePagination
            }}
            isLoading={isLoading}
            data={data}
          />
        </Stack>
      </MainLayout>
    </FormikForm>
  );
}
