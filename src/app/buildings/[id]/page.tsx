import MainLayout from "@/components/layouts/MainLayout";
import SingleBuilding from "@/components/pages/objects/SingleBuilding";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <SingleBuilding />
      </MainLayout>
    </Auth>
  );
}
