"use client";

import SiteContent from "@/components/site/SiteContent";
import SiteHeader from "@/components/site/SiteHeader";
import SiteSidebar from "@/components/site/SiteSidebar";
import { Box } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <div className="site-admin-page">
      <SiteHeader />

      <Box sx={{ display: "flex", minHeight: "calc(100vh - 88px)" }}>
        <SiteSidebar />
        <SiteContent />
      </Box>
    </div>
  );
}
