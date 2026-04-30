/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import BasePagination from "@/components/elements/BasePagination";
import SearchForm from "@/components/elements/forms/SearchForm";
import Tabs from "@/components/elements/Tabs";
import BaseText from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { createConversation } from "@/services/conversation.service";
import { Avatar, Box, Stack } from "@mui/material";
import debounce from "lodash.debounce";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
          borderBottom: "0.5px solid #303651"
        }
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Avatar sx={{ width: 40, height: 40 }} src={picture} />
        <Stack spacing={0.5}>
          <BaseText>{item.name}</BaseText>
          {/* <BaseText2>Печатает...</BaseText2> */}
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
  tab,
  tabs,
  conversations,
  onTabChange,
  selectConversation,
  fetchUsers,
  fetchClients,
  searchResults,
  fetchConversations,
  paginationProps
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
  const [filteredConversations, setFilteredConversations] = useState<any[]>(conversations);
  const conversationsRef = useRef(conversations);
  const searchRef = useRef("");
  const tabRef = useRef(tab.value);
  const fetchUsersRef = useRef(fetchUsers);
  const fetchClientsRef = useRef(fetchClients);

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
    []
  );

  useEffect(() => {
    conversationsRef.current = conversations;
    setFilteredConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    tabRef.current = tab.value;
    fetchUsersRef.current = fetchUsers;
    fetchClientsRef.current = fetchClients;
  }, [fetchClients, fetchUsers, tab.value]);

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
    [debouncedSearch]
  );

  const handleSelect = async (data: any) => {
    const conv = await createConversation({
      conversation_type: "private",
      participant_ids: [data.id],
      name: data.title
    });
    selectConversation(conv);
    fetchConversations();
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
            justifyContent: "space-between"
          }}
        >
          {/* <InputForm fullWidth placeholder="Поиск ..." Icon={SearchIcon} /> */}
          <SearchForm results={searchResults} onSearch={handleSearch} onSelect={handleSelect} />
          {/* <IconButton>
            <DataIcon />
          </IconButton> */}
        </Box>

        <Stack spacing={1}>
          {filteredConversations.map((user: any) => (
            <ChatListItem onSelect={() => selectConversation(user)} item={user} key={user.id} />
          ))}

          {paginationProps.count > 1 ? <BasePagination {...paginationProps} /> : null}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
