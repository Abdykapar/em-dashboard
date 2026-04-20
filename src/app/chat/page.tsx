/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import MainLayout from "@/components/layouts/MainLayout";
import ChatForm from "@/components/pages/chat/ChatForm";
import ChatList from "@/components/pages/chat/ChatList";
import { useClientsList } from "@/hooks/service/useClientsList";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { chatService } from "@/services/chat.service";
import { createConversation } from "@/services/conversation.service";
import Auth from "@/utils/Auth";
import { CONVERSATION_TYPES } from "@/utils/contstants";
import { Box } from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";

const tabs = [
  {
    value: "team",
    name: "Команда"
  },
  {
    value: "client",
    name: "Клиенты"
  }
];

function ChatPage() {
  const { data, fetch } = useUsersQuery(true, { pageSize: 5 });
  const { data: clients, fetch: fetchClients } = useClientsList(false, { pageSize: 5 });
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [tab, setTab] = useState(tabs[0]);
  const [user, setUser] = useState(null);

  const handleTab = (tab: { name: string; value: string }) => {
    setTab(tab);

    if (tab.value === "team") {
      fetch({ pageSize: 5 });
    } else fetchClients({ pageSize: 5 });
  };

  const users = useMemo(
    () =>
      tab.value === "team"
        ? data.map((i) => ({ full_name: [i.first_name, i.last_name].filter((i) => i).join(" "), id: i.id }))
        : clients,
    [tab, data, clients]
  );

  useEffect(() => {
    if (!conversationId) return;

    chatService.connect(conversationId);

    return () => {
      chatService.close();
    };
  }, [conversationId]);

  const hanldeSelect = async (user: any) => {
    const conv = await createConversation({
      conversation_type: CONVERSATION_TYPES.PRIVATE,
      participant_ids: [user.id]
    });
    setUser(user);
    setConversationId(conv.id);
  };

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "minmax(200px, 368px) 2fr",
        gap: "1rem"
      }}
    >
      <ChatList hanldeSelect={hanldeSelect} users={users} tab={tab} tabs={tabs} onTabChange={handleTab} />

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
