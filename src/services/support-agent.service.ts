/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export async function getSupportAgents(
  params?: object,
): Promise<RequestResponse<any>> {
  return apiFetch(
    `chat/support/agents/${params ? ObjectToQueryString(params) : ""}`,
  );
}

export async function grantSupportAgent(userId: string): Promise<any> {
  return apiFetch(`chat/support/agents/grant/`, {
    method: "post",
    body: JSON.stringify({ user_id: userId }),
    auth: { token: undefined },
  });
}

export async function revokeSupportAgent(userId: string): Promise<any> {
  return apiFetch(`chat/support/agents/${userId}/revoke/`, {
    method: "post",
    auth: { token: undefined },
  });
}
