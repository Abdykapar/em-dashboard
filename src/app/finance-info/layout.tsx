"use client";

import { FinanceInfoProvider } from "@/components/pages/finance-info/hooks/FinanceInfoStore";
import React from "react";

// Keeps the section's in-memory data while moving between the objects list and an object page.
export default function FinanceInfoLayout({ children }: { children: React.ReactNode }) {
  return <FinanceInfoProvider>{children}</FinanceInfoProvider>;
}
