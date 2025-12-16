"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ObjectsView from "@/components/pages/objects/ObjectsView";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <ObjectsView />
      </MainLayout>
    </Auth>
  );
}
