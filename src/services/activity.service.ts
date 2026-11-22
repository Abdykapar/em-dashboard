/* eslint-disable @typescript-eslint/no-explicit-any */
import { RequestResponse } from "@/types";
import { apiFetch } from "./http";
import { ObjectToQueryString } from "@/utils/helpers";

export interface ActivityInterface {
  action: string;
  changes: string;
  user: {
    email: string;
    first_name: string;
    last_name: string;
  };
  object_repr: string;
  timestamp: string;
  content_type: string;
}

export const activityActionColor: { [key: string]: any } = {
  CREATE: "success",
  UPDATE: "info",
  DELETE: "error",
};

export const activityActionNames: { [key: string]: string } = {
  CREATE: "Создано",
  UPDATE: "Обновлено",
  DELETE: "Удалено",
};

export const activitySectionNames: { [key: string]: string } = {
  apartment: "Квартиры",
  apartmentlayout: "Планировки",
  building: "Объекты",
  comment: "Комментарии",
  datasource: "Объекты",
  file: "Файл(фото)",
  notepad: "Блокнот",
  plannerboard: "Доска задач",
  plannertask: "Задачи",
  role: "Роли",
  salesfunnel: "Воронка продаж",
  staffrequest: "Заявки",
  useraccount: "Сотрудники",
};

export async function activityLogsList(
  params?: object,
): Promise<RequestResponse<ActivityInterface>> {
  return apiFetch(`activity-logs/${params ? ObjectToQueryString(params) : ""}`);
}
