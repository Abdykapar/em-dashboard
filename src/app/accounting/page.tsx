"use client";

import FormikForm from "@/components/elements/forms/FormikForm";
import MainLayout from "@/components/layouts/MainLayout";
import AccountingCards from "@/components/pages/accounting/AccountingCards";
import AccountingTabs from "@/components/pages/accounting/AccountingTabs";
import AccountingUsersList from "@/components/pages/accounting/AccountingUsersList";
import Auth from "@/utils/Auth";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
        <MainLayout>
          <Stack spacing={2}>
            <AccountingCards />
            <AccountingTabs />
            <AccountingUsersList />
          </Stack>
        </MainLayout>
      </FormikForm>
    </Auth>
  );
}
