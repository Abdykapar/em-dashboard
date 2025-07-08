import MainLayout from "@/components/layouts/MainLayout";
import ApplicationsCards from "@/components/pages/applications/ApplicationsCards";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <ApplicationsCards />
    </MainLayout>
  );
}
