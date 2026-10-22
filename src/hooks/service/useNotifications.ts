'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useAppSelector } from '@/store/hooks';
import {
  NotificationFilters, NotificationInterface, notificationsList, unreadNotificationCount,
} from '@/services/notification.service';

const PAGE_SIZE = 20;

export function useNotifications(open: boolean, filters: NotificationFilters) {
  const userId = useAppSelector((state) => state.user.currentUser?.id);
  const [items, setItems] = useState<NotificationInterface[]>([]);
  const [count, setCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const request = useRef(0);
  const { is_read, kind } = filters;

  const refreshCount = useCallback(async () => {
    if (!userId) return;
    try {
      const result = await unreadNotificationCount();
      setUnreadCount(result.count);
    } catch { /* Keep the last known count during transient failures. */ }
  }, [userId]);

  const load = useCallback(async (offset = 0) => {
    if (!userId) return;
    const version = ++request.current;
    setLoading(true);
    setError('');
    try {
      const result = await notificationsList({ is_read, kind, limit: PAGE_SIZE, offset });
      if (version !== request.current) return;
      setItems((previous) => offset ? [...previous, ...result.results.filter((item) => !previous.some((p) => p.id === item.id))] : result.results);
      setCount(result.count);
    } catch {
      if (version === request.current) setError('Не удалось загрузить уведомления. Попробуйте ещё раз.');
    } finally {
      if (version === request.current) setLoading(false);
    }
  }, [userId, is_read, kind]);

  useEffect(() => {
    setUnreadCount(0);
    if (!userId) return;
    void refreshCount();
    const interval = setInterval(() => { void refreshCount(); }, 30000);
    return () => clearInterval(interval);
  }, [userId, refreshCount]);

  useEffect(() => {
    setItems([]);
    setCount(0);
    setError('');
    setLoading(false);
    if (open) void load();
    return () => { request.current += 1; };
  }, [open, load]);

  return { items, count, unreadCount, loading, error, load, refreshCount };
}
