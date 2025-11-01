"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ChatForm from "@/components/pages/chat/ChatForm";
import ChatList from "@/components/pages/chat/ChatList";
import Auth from "@/utils/Auth";
import { Box } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "minmax(200px, 368px) 2fr",
            gap: "1rem",
          }}
        >
          <ChatList />

          <ChatForm />
        </Box>
      </MainLayout>
    </Auth>
  );
}
