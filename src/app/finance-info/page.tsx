"use client";

import FinanceInfoPage from "@/components/pages/finance-info/FinanceInfoPage";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <FinanceInfoPage />
    </Auth>
  );
}
