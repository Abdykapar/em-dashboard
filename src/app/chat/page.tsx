/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ChatForm from "@/components/pages/chat/ChatForm";
import ChatList from "@/components/pages/chat/ChatList";
import { useClientsList } from "@/hooks/service/useClientsList";
import { useConversations } from "@/hooks/service/useConversations";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { chatService } from "@/services/chat.service";
import { useAppSelector } from "@/store/hooks";
import Auth from "@/utils/Auth";
import { Box } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";

const tabs = [
  {
    value: "team",
    name: "Команда",
  },
  {
    value: "client",
    name: "Клиенты",
  },
];

function ChatPage() {
  const { data: users, fetch: fetchUsers } = useUsersQuery(true, {
    pageSize: 10,
  });
  const { data: clients, fetch: fetchClients } = useClientsList(false, {
    pageSize: 10,
  });
  const {
    data: conversations,
    fetch: fetchConversations,
    count,
    currentPage
  } = useConversations({
    tab: "team"
  });
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [tab, setTab] = useState(tabs[0]);
  const [user, setUser] = useState<any>(null);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const handleTab = (tab: { name: string; value: string }) => {
    setTab(tab);
    fetchConversations({ tab: tab.value });

    // if (tab.value === "team") {
    //   fetch({ pageSize: 5 });
    // } else fetchClients({ pageSize: 5 });
  };
  const searchResults = useMemo(
    () =>
      tab.value === "team"
        ? users
            .filter((i) => i.id !== currentUser?.id)
            .map((i) => ({
              ...i,
              title: [i.first_name, i.last_name].filter((i) => i).join(" "),
              id: i.id,
              image: i.profile_picture?.file,
              subtitle: i.role?.name
            }))
        : clients
            .filter((i) => i?.user?.id !== currentUser?.id)
            .map((i) => ({
              ...i,
              id: i.user,
              subtitle: "Клиент",
              title: i.full_name
            })),
    [tab.value, users, clients, currentUser?.id]
  );

  useEffect(() => {
    if (!conversationId) return;

    chatService.connect(conversationId);

    return () => {
      chatService.close();
    };
  }, [conversationId]);

  const getConversations = useCallback(
    (params?: any) => {
      fetchConversations({
        tab: tab.value,
        ...params
      });
    },
    [fetchConversations, tab]
  );

  const selectConversation = (user: any) => {
    setConversationId(user.id);
    setUser(user);
    console.log("user", user);
  };

  const handlePagination = useCallback(
    (e: any, page: number) => {
      getConversations({
        page: page - 1
      });
    },
    [getConversations]
  );

  const paginationProps = useMemo(
    () => ({
      count: Math.ceil((count ?? 0) / 10),
      onChange: handlePagination,
      page: currentPage
    }),
    [count, currentPage, handlePagination]
  );

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "minmax(200px, 368px) 2fr",
        gap: "1rem"
      }}
    >
      <ChatList
        selectConversation={selectConversation}
        conversations={conversations}
        tab={tab}
        tabs={tabs}
        onTabChange={handleTab}
        fetchUsers={fetchUsers}
        fetchClients={fetchClients}
        searchResults={searchResults}
        fetchConversations={getConversations}
        paginationProps={paginationProps}
      />

      <ChatForm chatService={chatService} item={user} conversationId={conversationId} />
    </Box>
  );
}

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <ChatPage />
      </MainLayout>
    </Auth>
  );
}
