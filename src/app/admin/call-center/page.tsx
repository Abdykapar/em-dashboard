import CallCenterPage from "@/components/pages/admin/CallCenterPage";
import Auth from "@/utils/Auth";
import React from "react";

export default async function page() {
  return (
    <Auth>
      <CallCenterPage />
    </Auth>
  );
}
