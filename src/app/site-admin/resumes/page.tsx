"use client";

import SiteHeader from "@/components/site/SiteHeader";
import SiteSidebar from "@/components/site/SiteSidebar";
import ResumesContent from "@/components/site/ResumesContent";
import { Box } from "@mui/material";
import React from "react";

export default function ResumesPage() {
  return (
    <div className="site-admin-page">
      <SiteHeader />

      <Box sx={{ display: "flex", minHeight: "calc(100vh - 88px)" }}>
        <SiteSidebar />
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            padding: "24px",
            backgroundColor: "var(--mui-palette-background-default)",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <ResumesContent />
        </Box>
      </Box>
    </div>
  );
}
