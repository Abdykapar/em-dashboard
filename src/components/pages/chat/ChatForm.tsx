/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BaseText, { BaseText2, BaseTitle } from "@/components/elements/Texts";
import ChatDoubleCheck from "@/components/icons/ChatDoubleCheck";
import ChatSinlgeCheck from "@/components/icons/ChatSinlgeCheck";
import EmojiHappy from "@/components/icons/EmojiHappy";
import SendIcon from "@/components/icons/SendIcon";
import { useConversationMessages } from "@/hooks/service/useConversationMessages";
import { useAppSelector } from "@/store/hooks";
import { formatDate, JoinStrings } from "@/utils/helpers";
import { Avatar, Box, IconButton, Stack } from "@mui/material";
import React, { FormEvent, useEffect, useMemo, useRef, useState } from "react";

function getOtherParticipant(item: any, currentUserId?: string) {
  const participants = Array.isArray(item?.participants) ? item.participants : [];

  return (
    participants.find((participant: any) => {
      const user = participant?.user && typeof participant.user === "object" ? participant.user : participant;
      const participantId = participant?.user && typeof participant.user !== "object" ? participant.user : user?.id;

      return participantId !== currentUserId;
    }) ?? item
  );
}

function ChatSubmitForm({ chatService, getMessages }: { chatService: any; getMessages: () => void }) {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showEmotes, setShowEmotes] = useState(false);
  const basicEmotes = ["😀", "😂", "😍", "👍", "🎉", "❤️"];

  const sendContent = async (rawContent: string) => {
    const content = rawContent.trim();

    if (!content) {
      console.warn("[chat-flow] Blocked submit: empty message.");
      return;
    }

    if (!chatService || typeof chatService.sendMessage !== "function") {
      console.error("[chat-flow] Submit failed: chatService.sendMessage is missing or invalid.", {
        chatService
      });
      return;
    }

    setIsSending(true);
    try {
      console.debug("[chat-flow] Sending message...");
      const sent = await Promise.resolve(chatService.sendMessage(content));
      console.debug("[chat-flow] Message sent. Fetching conversation to sync UI...", sent);
      await Promise.resolve(getMessages());
      setMessage("");
      console.debug("[chat-flow] Chat flow completed. If UI is stale, inspect getMessages response.");
    } catch (error) {
      console.error(
        "[chat-flow] Chat flow failed. Most likely issue is send failure or fetch race/response mismatch.",
        error
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await sendContent(message);
  };

  const handleEmoteClick = (emote: string) => {
    setShowEmotes(false);
    setMessage((prev) => `${prev}${emote}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box className="chat-submit-form">
        <Box className="chat-submit-icons-before">
          {/* <IconButton type="button">
            <PaperClipIcon />
          </IconButton> */}
          <IconButton type="button" onClick={() => setShowEmotes((prev) => !prev)}>
            <EmojiHappy />
          </IconButton>
          {showEmotes && (
            <Box
              sx={{
                position: "absolute",
                left: 0,
                bottom: "52px",
                display: "flex",
                gap: "2px",
                padding: "4px",
                borderRadius: "8px",
                backgroundColor: "var(--mui-palette-background-paper)",
                border: "1px solid var(--mui-palette-grey-300)",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.08)"
              }}
            >
              {basicEmotes.map((emote) => (
                <IconButton
                  key={emote}
                  type="button"
                  size="small"
                  disabled={isSending}
                  onClick={() => handleEmoteClick(emote)}
                >
                  <span style={{ fontSize: "18px", lineHeight: 1 }}>{emote}</span>
                </IconButton>
              ))}
            </Box>
          )}
        </Box>
        <Box className="chat-submit-icons-after">
          <IconButton type="submit" disabled={isSending}>
            <SendIcon />
          </IconButton>
        </Box>
        <input style={{ width: "100%" }} value={message} onChange={(e) => setMessage(e.target.value)} />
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
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const participant = useMemo(() => getOtherParticipant(item, currentUser?.id), [currentUser?.id, item]);
  const user = participant?.user && typeof participant.user === "object" ? participant.user : participant;
  const name =
    user?.full_name || JoinStrings([user?.first_name, user?.last_name]) || user?.username || item?.name;
  const picture = useMemo(
    () => user?.profile_picture?.file ?? item?.profile_picture?.file ?? "/images/user.png",
    [item, user],
  );
  const getMessagesRef = useRef(getMessages);

  useEffect(() => {
    getMessagesRef.current = getMessages;
  });

  useEffect(() => {
    if (!conversationId) return;

    chatService.connect(conversationId, {
      onMessageNew: () => getMessagesRef.current(),
      onReadUpdate: () => getMessagesRef.current()
    });
    getMessagesRef.current();

    return () => {
      chatService.close();
    };
  }, [chatService, conversationId]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
  }, [conversationId, messages.length]);

  const reversed = [...messages].reverse();

  return (
    <Box className="chat-form">
      <Box className="chat-form-header">
        <Avatar sx={{ width: 24, height: 24 }} src={picture} />
        <BaseText>{name}</BaseText>
      </Box>

      <Box className="chat-form-body">
        {conversationId ? (
          <Stack
            ref={messagesContainerRef}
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
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
            <img src="/empty-chat.png" width="50%" alt="" />
          </Box>
        )}

        {conversationId ? <ChatSubmitForm getMessages={getMessages} chatService={chatService} /> : null}
      </Box>
    </Box>
  );
}
