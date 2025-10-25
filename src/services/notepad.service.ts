import { apiFetch } from "./http";

export interface NotepadResponse {
  results: NotepadInterface[];
  count: number;
  next: string;
  previous: string;
}
export interface NotepadInterface {
  id?: string;
  name?: string;
  description: string;
}

export async function getList(): Promise<NotepadResponse> {
  return apiFetch<NotepadResponse>("notepads/");
}

export async function update({
  id,
  ...rest
}: NotepadInterface): Promise<NotepadResponse> {
  return apiFetch<NotepadResponse>(`notepads/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(rest),
    auth: { token: undefined },
  });
}

export async function create(data: NotepadInterface): Promise<NotepadResponse> {
  return apiFetch<NotepadResponse>(`notepads/create/`, {
    method: "post",
    body: JSON.stringify(data),
    auth: { token: undefined },
  });
}

export async function deleteNotepad(id: string) {
  return apiFetch<NotepadResponse>(`notepads/${id}/delete`, {
    method: "delete",
    auth: { token: undefined },
  });
}
