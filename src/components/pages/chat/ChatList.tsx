/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import InputForm from "@/components/elements/forms/InputForm";
import Tabs from "@/components/elements/Tabs";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import ChatSinlgeCheck from "@/components/icons/ChatSinlgeCheck";
import DataIcon from "@/components/icons/DataIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Avatar, Box, IconButton, Stack } from "@mui/material";
import React, { useMemo } from "react";

function ChatListItem({ item, onSelect }: { item: any; onSelect: () => void }) {
  const picture = useMemo(
    () => item.profile_picture?.file ?? "/images/user.png",
    [item],
  );

  return (
    <Box
      onClick={onSelect}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        justifyContent: "space-between",
        cursor: "pointer",
        padding: "8px",
        "&:not(:last-child)": {
          borderBottom: "0.5px solid #303651",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Avatar sx={{ width: 40, height: 40 }} src={picture} />
        <Stack spacing={0.5}>
          <BaseText>{item.full_name}</BaseText>
          <BaseText2>Печатает...</BaseText2>
        </Stack>
      </Box>
      <Stack spacing={0.5}>
        {/* <BaseText2>12:53.</BaseText2>
        <ChatSinlgeCheck /> */}
      </Stack>
    </Box>
  );
}

export default function ChatList({
  users,
  tab,
  tabs,
  conversations,
  onTabChange,
  hanldeSelect,
  selectConversation,
}: {
  users: any;
  tab: any;
  tabs: any;
  conversations: any;
  onTabChange: (tab: any) => void;
  hanldeSelect: (c: any) => void;
  selectConversation: (c: any) => void;
}) {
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
            placeholder="Поиск документа"
            Icon={SearchIcon}
          />
          <IconButton>
            <DataIcon />
          </IconButton>
        </Box>

        <Tabs selectedTab={tab.value} tabs={tabs} onTabChange={onTabChange} />

        <Stack spacing={1}>
          {conversations.map((user: any) => (
            <ChatListItem
              onSelect={() => selectConversation(user)}
              item={user}
              key={user.id}
            />
          ))}
          {conversations.length > 5
            ? users.map((user: any) => (
                <ChatListItem
                  onSelect={() => hanldeSelect(user)}
                  item={user}
                  key={user.id}
                />
              ))
            : null}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
