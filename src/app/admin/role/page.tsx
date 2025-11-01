"use client";
import RolePage from "@/components/pages/admin/RolePage";
import Auth from "@/utils/Auth";
import React from "react";

export default async function page() {
  return (
    <Auth>
      <RolePage />
    </Auth>
  );
}
