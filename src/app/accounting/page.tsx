"use client";

import AccountingPage from "@/components/pages/accounting/AccountingPage";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <AccountingPage />
    </Auth>
  );
}
