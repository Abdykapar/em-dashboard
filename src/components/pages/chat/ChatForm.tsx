/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BaseText, { BaseText2, BaseTitle } from "@/components/elements/Texts";
import ChatDoubleCheck from "@/components/icons/ChatDoubleCheck";
import ChatSinlgeCheck from "@/components/icons/ChatSinlgeCheck";
import EmojiHappy from "@/components/icons/EmojiHappy";
import PaperClipIcon from "@/components/icons/PaperClipIcon";
import SendIcon from "@/components/icons/SendIcon";
import { useConversationMessages } from "@/hooks/service/useConversationMessages";
import { useAppSelector } from "@/store/hooks";
import { formatDate } from "@/utils/helpers";
import { Avatar, Box, IconButton, Stack } from "@mui/material";
import React, { FormEvent, useEffect, useMemo, useState } from "react";

function ChatSubmitForm({
  chatService,
  getMessages,
}: {
  chatService: any;
  getMessages: () => void;
}) {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const content = message.trim();

    if (!content) {
      console.warn("[chat-flow] Blocked submit: empty message.");
      return;
    }

    if (!chatService || typeof chatService.send !== "function") {
      console.error(
        "[chat-flow] Submit failed: chatService.send is missing or invalid.",
        { chatService },
      );
      return;
    }

    setIsSending(true);
    try {
      console.debug("[chat-flow] Sending message...");
      const sent = await Promise.resolve(chatService.sendMessage(content));
      console.debug(
        "[chat-flow] Message sent. Fetching conversation to sync UI...",
        sent,
      );
      await Promise.resolve(getMessages());
      setMessage("");
      console.debug(
        "[chat-flow] Chat flow completed. If UI is stale, inspect getMessages response.",
      );
    } catch (error) {
      console.error(
        "[chat-flow] Chat flow failed. Most likely issue is send failure or fetch race/response mismatch.",
        error,
      );
    } finally {
      setIsSending(false);
    }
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
          <IconButton type="submit" disabled={isSending}>
            <SendIcon />
          </IconButton>
        </Box>
        <input
          style={{ width: "100%" }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Box>
    </form>
  );
}

function ChatMessage({
  picture,
  message,
  userId,
}: {
  align?: string;
  picture: string;
  name: string;
  message: any;
  userId: string;
}) {
  const sameUser = useMemo(
    () => userId === message.sender_id,
    [userId, message],
  );

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        justifyContent: !sameUser ? "flex-start" : "flex-end",
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: "1rem",
          alignItems: "flex-end",
          maxWidth: "330px",
          flexDirection: !sameUser ? "row" : "row-reverse",
        }}
      >
        <Avatar sx={{ width: 40, height: 40 }} src={picture} />

        <Box className="chat-message-body">
          <BaseTitle>{message.sender_name}</BaseTitle>
          <BaseText sxStyle={{ fontFamily: "Cera Pro !important" }}>
            {message.content}
          </BaseText>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
            <BaseText2 sxStyle={{ fontFamily: "Cera Pro !important" }}>
              {formatDate(message.created)}
            </BaseText2>
            {message.is_read ? <ChatDoubleCheck /> : <ChatSinlgeCheck />}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function ChatForm({
  item,
  conversationId,
  chatService,
}: {
  item: any;
  conversationId: string | null;
  chatService: any;
}) {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const { data: messages, fetch: getMessages } =
    useConversationMessages(conversationId);
  const picture = useMemo(
    () => item?.profile_picture?.file ?? "/images/user.png",
    [item],
  );

  useEffect(() => {
    if (conversationId) getMessages();
  }, [conversationId]);

  const reversed = [...messages].reverse();

  return (
    <Box className="chat-form">
      <Box className="chat-form-header">
        <Avatar sx={{ width: 24, height: 24 }} src={picture} />
        <BaseText>{item?.full_name}</BaseText>
      </Box>

      <Box className="chat-form-body">
        <Stack
          spacing={2.5}
          sx={{ overflow: "auto", paddingY: "24px", paddingRight: "24px" }}
        >
          {reversed.map((message) => (
            <ChatMessage
              userId={currentUser?.id ?? ""}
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
