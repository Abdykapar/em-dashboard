import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface ConversationInterface {
  conversation_type: string;
  id: string;
  last_message: string;
  name: string;
  other_participants_read_at: string;
  participants: string;
  unread_count: number;
}

export async function createConversation(data: object): Promise<ConversationInterface> {
  return apiFetch(`chat/conversations/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function openSupportConversation(clientId: string): Promise<ConversationInterface> {
  return apiFetch(`chat/support/conversation/`, {
    method: "post",
    body: JSON.stringify({ client_id: clientId }),
    auth: { token: undefined }
  });
}

export async function updateConversation(
  data: object,
  id: string,
): Promise<RequestResponse<ConversationInterface>> {
  return apiFetch(`chat/conversations/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function conversationList(
  params?: object,
): Promise<RequestResponse<ConversationInterface>> {
  return apiFetch(
    `chat/conversations/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function conversationMessages(
  pk: string,
  params?: object,
): Promise<RequestResponse<ConversationInterface>> {
  return apiFetch(
    `chat/conversations/${pk}/messages/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function getConversation(
  id: string,
  params?: object,
): Promise<RequestResponse<ConversationInterface>> {
  return apiFetch(
    `chat/conversations/${id}/${params ? ObjectToQueryString(params) : ""}`,
  );
}
