/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface TaskInterface {
  assignees: string[];
  board: string;
  date: string;
  description: string;
  time: string;
  title: string;
  id: string;
}

export async function createTask(
  data: object,
): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/tasks/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function createBoard(data: object): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/boards/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function updateTask(
  data: object,
  id: string,
): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/tasks/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function updateBoard(data: object, id: string): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/boards/${id}/update/`, {
    method: "PATCH",
    body: JSON.stringify(data),
    auth: { token: undefined }
  });
}

export async function tasksList(
  params?: object,
): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/tasks/${params ? ObjectToQueryString(params) : ""}`);
}

export async function boardsList(params?: object): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/boards/${params ? ObjectToQueryString(params) : ""}`);
}

export async function getTask(
  id: string,
): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/tasks/${id}/`);
}

export async function getBoard(id: string): Promise<RequestResponse<TaskInterface>> {
  return apiFetch(`planner/boards/${id}/`);
}

export async function deleteTask(id: string) {
  return apiFetch(`planner/tasks/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined }
  });
}

export async function deleteBoard(id: string) {
  return apiFetch(`planner/boards/${id}/delete/`, {
    method: "delete",
    auth: { token: undefined }
  });
}
