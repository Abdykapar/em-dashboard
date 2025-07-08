import MainLayout from "@/components/layouts/MainLayout";
import EmployeeCard from "@/components/pages/employee/EmployeeCard";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <EmployeeCard />
    </MainLayout>
  );
}
