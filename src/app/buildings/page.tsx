"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ObjectsCrud from "@/components/pages/objects/ObjectsCrud";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <ObjectsCrud />
      </MainLayout>
    </Auth>
  );
}
