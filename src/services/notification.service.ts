import { RequestResponse } from '@/types';
import { ObjectToQueryString } from '@/utils/helpers';
import { apiFetch } from './http';

export type NotificationKind = 'BROADCAST' | 'PAYMENT_REMINDER';

export interface NotificationInterface {
  id: string;
  title: string;
  body: string;
  created: string;
  is_read: boolean;
  read_at: string | null;
  kind: NotificationKind;
  object_id: string | null;
}

export interface NotificationFilters {
  is_read?: boolean;
  kind?: NotificationKind;
  limit?: number;
  offset?: number;
}

export interface BroadcastNotificationBody {
  title: string;
  body?: string;
  audience?: 'all' | 'clients' | 'staff' | null;
  roles?: string[];
  users?: string[];
}

export function notificationsList(params: NotificationFilters = {}) {
  return apiFetch<RequestResponse<NotificationInterface>>(`notifications/${ObjectToQueryString(params)}`);
}

export function getNotification(id: string) {
  return apiFetch<NotificationInterface>(`notifications/${encodeURIComponent(id)}/`);
}

export function unreadNotificationCount() {
  return apiFetch<{ count: number }>('notifications/unread-count/');
}

export function markNotificationRead(id: string) {
  return apiFetch<NotificationInterface>(`notifications/${encodeURIComponent(id)}/read/`, { method: 'POST' });
}

export function markAllNotificationsRead() {
  return apiFetch<{ count: number }>('notifications/read-all/', { method: 'POST' });
}

export function deleteNotification(id: string) {
  return apiFetch<void>(`notifications/${encodeURIComponent(id)}/delete/`, { method: 'DELETE' });
}

export function deleteAllNotifications() {
  return apiFetch<{ count: number }>('notifications/delete-all/', { method: 'DELETE' });
}

export function broadcastNotification(data: BroadcastNotificationBody) {
  return apiFetch<{ count: number }>('notifications/broadcast/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export type PaymentReminderStage = 'before_3_days' | 'payment_day' | 'after_3_days' | 'after_7_days' | 'after_30_days';

export interface PaymentReminderTemplate {
  stage: PaymentReminderStage;
  label: string;
  title: string;
  body: string;
  is_enabled: boolean;
  is_overdue: boolean;
  offset_days: number;
  updated: string;
}

export interface PaymentReminderVariable {
  name: string;
  placeholder: string;
  description: string;
  example: string;
}

export function paymentReminderTemplates() {
  return apiFetch<PaymentReminderTemplate[]>('notifications/payment-reminder-templates/');
}

export function paymentReminderVariables() {
  return apiFetch<PaymentReminderVariable[]>('notifications/payment-reminder-variables/');
}

export function updatePaymentReminderTemplate(stage: PaymentReminderStage, data: Partial<Pick<PaymentReminderTemplate, 'title' | 'body' | 'is_enabled'>>) {
  return apiFetch<PaymentReminderTemplate>(`notifications/payment-reminder-templates/${encodeURIComponent(stage)}/update/`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}
