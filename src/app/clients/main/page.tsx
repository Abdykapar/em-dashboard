import MainLayout from "@/components/layouts/MainLayout";
import ClientListForm from "@/components/pages/client/ClientListForm";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <ClientListForm />
    </MainLayout>
  );
}
