"use client";

import MainLayout from "@/components/layouts/MainLayout";
import ClientListForm from "@/components/pages/client/ClientListForm";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <ClientListForm />
      </MainLayout>
    </Auth>
  );
}
