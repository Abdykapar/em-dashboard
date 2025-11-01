"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ObjectsCrud from "@/components/pages/objects/ObjectsCrud";
import ObjectsView from "@/components/pages/objects/ObjectsView";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  const isEdit = false;
  return (
    <Auth>
      <MainLayout>{isEdit ? <ObjectsCrud /> : <ObjectsView />}</MainLayout>
    </Auth>
  );
}
