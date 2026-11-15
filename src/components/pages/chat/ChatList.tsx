/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BasePagination from "@/components/elements/BasePagination";
import SearchForm from "@/components/elements/forms/SearchForm";
import Tabs from "@/components/elements/Tabs";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { ApiError } from "@/services/errors";
import { chatService } from "@/services/chat.service";
import { createConversation, openSupportConversation } from "@/services/conversation.service";
import { useAppSelector } from "@/store/hooks";
import { JoinStrings } from "@/utils/helpers";
import { Avatar, Box, Stack } from "@mui/material";
import debounce from "lodash.debounce";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

function apiErrorMessage(detail: unknown): string {
  if (typeof detail === "string") return detail;
  const values = Array.isArray(detail)
    ? detail
    : detail && typeof detail === "object"
      ? Object.values(detail)
      : [];
  return values
    .flat()
    .filter((value): value is string => typeof value === "string")
    .join(" ");
}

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

function ChatListItem({
  currentUserId,
  item,
  onSelect
}: {
  currentUserId?: string;
  item: any;
  onSelect: () => void;
}) {
  const participant = useMemo(() => getOtherParticipant(item, currentUserId), [currentUserId, item]);
  const user = participant?.user && typeof participant.user === "object" ? participant.user : participant;
  const name =
    JoinStrings([item?.peer?.first_name, item?.peer?.last_name]) ||
    item?.peer?.full_name ||
    user?.full_name ||
    JoinStrings([user?.first_name, user?.last_name]) ||
    user?.username ||
    item.name;
  const picture = useMemo(
    () =>
      item?.peer?.profile_picture?.file ??
      user?.profile_picture?.file ??
      item.profile_picture?.file ??
      "/images/user.png",
    [item, user],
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
          <BaseText>{name}</BaseText>
          {/* <BaseText2>Печатает...</BaseText2> */}
        </Stack>
      </Box>
      <Stack spacing={0.5} sx={{ alignItems: "flex-end" }}>
        {/* <BaseText2>12:53.</BaseText2>
        <ChatSinlgeCheck /> */}
        {item?.unread_count > 0 && (
          <Box
            sx={{
              minWidth: "20px",
              height: "20px",
              padding: "0 6px",
              borderRadius: "10px",
              backgroundColor: "var(--mui-palette-info-main)",
              color: "#fff",
              fontSize: "12px",
              lineHeight: "20px",
              textAlign: "center",
            }}
          >
            {item.unread_count > 99 ? "99+" : item.unread_count}
          </Box>
        )}
      </Stack>
    </Box>
  );
}

export default function ChatList({
  tab,
  tabs,
  conversations,
  onTabChange,
  selectConversation,
  fetchUsers,
  fetchClients,
  searchResults,
  fetchConversations,
  paginationProps,
}: {
  tab: any;
  tabs: any;
  conversations: any;
  onTabChange: (tab: any) => void;
  selectConversation: (c: any) => void;
  fetchUsers: (c: any) => void;
  fetchClients: (c: any) => void;
  searchResults: any;
  fetchConversations: () => void;
  paginationProps: any;
}) {
  const currentUserId = useAppSelector((state) => state.user.currentUser?.id);
  const [filteredConversations, setFilteredConversations] =
    useState<any[]>(conversations);
  const [createError, setCreateError] = useState<string | null>(null);
  const conversationsRef = useRef(conversations);
  const searchRef = useRef("");
  const tabRef = useRef(tab.value);
  const fetchUsersRef = useRef(fetchUsers);
  const fetchClientsRef = useRef(fetchClients);
  const fetchConversationsRef = useRef(fetchConversations);

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        const query = value.trim().toLowerCase();

        if (!query) {
          setFilteredConversations(conversationsRef.current);
          return;
        }

        if (tabRef.current === "team") {
          fetchUsersRef.current({ search: query });
        } else fetchClientsRef.current({ search: query });
      }, 500),
    [],
  );

  useEffect(() => {
    conversationsRef.current = conversations;
    setFilteredConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    tabRef.current = tab.value;
    fetchUsersRef.current = fetchUsers;
    fetchClientsRef.current = fetchClients;
    fetchConversationsRef.current = fetchConversations;
  }, [fetchClients, fetchConversations, fetchUsers, tab.value]);

  useEffect(() => {
    return chatService.onServerEvent((event) => {
      if (event.type === "conversation.updated" || event.type === "conversation.read") {
        fetchConversationsRef.current();
      }
    });
  }, []);

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleSearch = useCallback(
    (value: string) => {
      searchRef.current = value;
      if (!value.trim()) {
        debouncedSearch.cancel();
        setFilteredConversations(conversationsRef.current);
        return;
      }

      debouncedSearch(value);
    },
    [debouncedSearch],
  );

  const handleSelect = async (data: any) => {
    setCreateError(null);
    try {
      const conv =
        tab.value === "client"
          ? await openSupportConversation(data.user)
          : await createConversation({
              kind: "direct",
              participant_ids: [data.user],
              subject: ""
            });
      selectConversation(conv);
      fetchConversations();
    } catch (error) {
      if (error instanceof ApiError) {
        // 400/403 carry a user-facing reason, e.g. ["Клиент не найден или неактивен."]
        if (error.status === 400 || error.status === 403) {
          const reason = apiErrorMessage(error.detail);
          if (reason) {
            setCreateError(reason);
            return;
          }
        }
        console.error("[chat-flow] Failed to create conversation.", {
          status: error.status,
          statusText: error.statusText,
          detail: error.detail,
        });
      } else {
        console.error("[chat-flow] Failed to create conversation.", error);
      }
      setCreateError("Не удалось создать чат. Попробуйте ещё раз.");
    }
  };
  return (
    <CardLayout>
      <Stack spacing={2}>
        <Tabs selectedTab={tab.value} tabs={tabs} onTabChange={onTabChange} />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            justifyContent: "space-between",
          }}
        >
          {/* <InputForm fullWidth placeholder="Поиск ..." Icon={SearchIcon} /> */}
          <SearchForm
            results={searchResults}
            onSearch={handleSearch}
            onSelect={handleSelect}
          />
          {/* <IconButton>
            <DataIcon />
          </IconButton> */}
        </Box>

        {createError && <BaseText2 sxStyle={{ color: "var(--mui-palette-error-main)" }}>{createError}</BaseText2>}

        <Stack spacing={1}>
          {filteredConversations.map((user: any) => (
            <ChatListItem
              onSelect={() => selectConversation(user)}
              currentUserId={currentUserId}
              item={user}
              key={user.id}
            />
          ))}

          {paginationProps.count > 1 ? (
            <BasePagination {...paginationProps} />
          ) : null}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
