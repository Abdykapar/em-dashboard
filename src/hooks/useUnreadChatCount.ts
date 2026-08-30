"use client";

import { useCallback, useEffect, useState } from "react";
import { conversationList } from "@/services/conversation.service";
import { chatService } from "@/services/chat.service";
import { useAppSelector } from "@/store/hooks";

const POLL_INTERVAL_MS = 30000;

export function useUnreadChatCount() {
  const isAuthenticated = useAppSelector((state) => !!state.user.currentUser);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const res = await conversationList({ limit: 100 });
      const total = (res.results ?? []).reduce(
        (sum, conversation) => sum + (conversation.unread_count || 0),
        0,
      );
      setUnreadCount(total);
    } catch {
      // ignore transient errors, keep last known count
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setUnreadCount(0);
      return;
    }

    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, POLL_INTERVAL_MS);
    const unsubscribe = chatService.onServerEvent((event) => {
      if (
        event.type === "conversation.updated" ||
        event.type === "conversation.read" ||
        event.type === "message.created"
      ) {
        fetchUnreadCount();
      }
    });

    return () => {
      clearInterval(interval);
      unsubscribe();
    };
  }, [fetchUnreadCount, isAuthenticated]);

  return unreadCount;
}
