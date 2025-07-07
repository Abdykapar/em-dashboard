"use client";

import InputForm from "@/components/elements/forms/InputForm";
import Tabs from "@/components/elements/Tabs";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import ChatSinlgeCheck from "@/components/icons/ChatSinlgeCheck";
import DataIcon from "@/components/icons/DataIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Avatar, Box, IconButton, Stack } from "@mui/material";
import React from "react";

const tabs = [
  {
    value: "all",
    name: "Команда",
  },
  {
    value: "unread",
    name: "Клиенты",
  },
];

function ChatListItem() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        justifyContent: "space-between",
        padding: "8px",
        "&:not(:last-child)": {
          borderBottom: "0.5px solid #303651",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Avatar
          sx={{ width: 40, height: 40 }}
          src={
            "https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_hybrid&w=740"
          }
        />
        <Stack spacing={0.5}>
          <BaseText>Анна де Армас</BaseText>
          <BaseText2>Асан печатает...</BaseText2>
        </Stack>
      </Box>
      <Stack spacing={0.5}>
        <BaseText2>12:53.</BaseText2>
        <ChatSinlgeCheck />
      </Stack>
    </Box>
  );
}

export default function ChatList() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            justifyContent: "space-between",
          }}
        >
          <InputForm
            fullWidth
            placeholder='Поиск документа'
            Icon={SearchIcon}
          />
          <IconButton>
            <DataIcon />
          </IconButton>
        </Box>

        <Tabs selectedTab={tabs[0].value} tabs={tabs} />

        <Stack spacing={1}>
          <ChatListItem />
          <ChatListItem />
          <ChatListItem />
          <ChatListItem />
          <ChatListItem />
        </Stack>
      </Stack>
    </CardLayout>
  );
}
