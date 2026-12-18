"use client";

import ObjectsListPage from "@/components/pages/finance-info/objects/ObjectsListPage";
import Auth from "@/utils/Auth";
import React from "react";

export default function page() {
  return (
    <Auth>
      <ObjectsListPage />
    </Auth>
  );
}
