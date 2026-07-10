import { SiteAdminProvider } from "@/utils/context/SiteAdminContext";
import React from "react";

export default function SiteAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteAdminProvider>{children}</SiteAdminProvider>;
}
