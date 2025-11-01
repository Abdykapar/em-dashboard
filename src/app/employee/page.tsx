"use client";
import MainLayout from "@/components/layouts/MainLayout";
import EmployeeCard from "@/components/pages/employee/EmployeeCard";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <EmployeeCard />
      </MainLayout>
    </Auth>
  );
}
