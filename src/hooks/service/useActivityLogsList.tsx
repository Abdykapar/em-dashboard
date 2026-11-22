/* eslint-disable @typescript-eslint/no-explicit-any */

import {
  ActivityInterface,
  activityLogsList,
} from "@/services/activity.service";

import { useEffect, useState } from "react";

export function useActivityLogsList(initialize: boolean = true) {
  const [data, setData] = useState<ActivityInterface[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [count, setCount] = useState(0);

  const getData = (params?: {
    limit?: number;
    offset?: number;
    search?: string;
    user?: string;
  }) => {
    setIsLoading(true);
    activityLogsList(params)
      .then((res: any) => {
        setData(res?.results);
        setCount(res?.count);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData();
  }, []);

  return { data, fetch: getData, isLoading, count };
}
