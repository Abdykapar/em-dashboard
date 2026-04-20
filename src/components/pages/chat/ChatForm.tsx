/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BaseText, { BaseText2 } from "@/components/elements/Texts";
import ChatDoubleCheck from "@/components/icons/ChatDoubleCheck";
import EmojiHappy from "@/components/icons/EmojiHappy";
import PaperClipIcon from "@/components/icons/PaperClipIcon";
import SendIcon from "@/components/icons/SendIcon";
import { useConversationMessages } from "@/hooks/service/useConversationMessages";
import { formatDate } from "@/utils/helpers";
import { Avatar, Box, IconButton, Stack } from "@mui/material";
import React, { FormEvent, useEffect, useMemo, useState } from "react";

function ChatSubmitForm({ chatService, getMessages }: { chatService: any; getMessages: () => void }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message) return;
    chatService.send({ content: message });
    getMessages();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box className="chat-submit-form">
        <Box className="chat-submit-icons-before">
          <IconButton>
            <PaperClipIcon />
          </IconButton>
          <IconButton>
            <EmojiHappy />
          </IconButton>
        </Box>
        <Box className="chat-submit-icons-after">
          <IconButton type="submit">
            <SendIcon />
          </IconButton>
        </Box>
        <input onChange={(e) => setMessage(e.target.value)} />
      </Box>
    </form>
  );
}

function ChatMessage({
  picture,
  message,
  userId
}: {
  align?: string;
  picture: string;
  name: string;
  message: any;
  userId: string;
}) {
  const sameUser = useMemo(() => userId === message.sender_id, [userId, message]);

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        justifyContent: !sameUser ? "flex-start" : "flex-end"
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: "1rem",
          alignItems: "flex-end",
          maxWidth: "330px",
          flexDirection: !sameUser ? "row" : "row-reverse"
        }}
      >
        <Avatar sx={{ width: 40, height: 40 }} src={picture} />

        <Box className="chat-message-body">
          <BaseText>{message.sender_name}</BaseText>
          <BaseText2>{message.content}</BaseText2>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
            <BaseText2>{formatDate(message.created)}</BaseText2>
            <ChatDoubleCheck />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function ChatForm({
  item,
  conversationId,
  chatService
}: {
  item: any;
  conversationId: string | null;
  chatService: any;
}) {
  const { data: messages, fetch: getMessages } = useConversationMessages(conversationId);
  const picture = useMemo(() => item?.profile_picture?.file ?? "/images/user.png", [item]);

  useEffect(() => {
    if (conversationId) getMessages();
  }, [conversationId]);

  return (
    <Box className="chat-form">
      <Box className="chat-form-header">
        <Avatar sx={{ width: 24, height: 24 }} src={picture} />
        <BaseText>{item.full_name}</BaseText>
      </Box>

      <Box className="chat-form-body">
        <Stack spacing={2.5} sx={{ overflow: "auto", paddingY: "24px", paddingRight: "24px" }}>
          {messages.map((message) => (
            <ChatMessage
              userId={item.id}
              key={message.id}
              message={message}
              picture={picture}
              name={item.full_name}
            />
          ))}
        </Stack>

        <ChatSubmitForm getMessages={getMessages} chatService={chatService} />
      </Box>
    </Box>
  );
}
