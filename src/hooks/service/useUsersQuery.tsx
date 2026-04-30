/* eslint-disable @typescript-eslint/no-explicit-any */
import { UserInterface, usersList } from "@/services/user.service";
import { useEffect, useState } from "react";

export function useUsersQuery(init = true, params?: any) {
  const [data, setData] = useState<UserInterface[]>([]);
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (init) {
      getData(params);
    }
  }, []);

  const getData = (params?: {
    exclude_clients?: boolean;
    page?: number;
    pageSize?: number;
    status?: string;
    permission?: string;
    search?: string;
  }) => {
    const {
      exclude_clients = true,
      page = 0,
      pageSize = 10,
      status,
      permission,
      search,
    } = params ?? {};
    setIsLoading(true);
    usersList({
      exclude_clients,
      limit: pageSize,
      offset: page * pageSize,
      status: status === "all" ? "" : status,
      permission,
      search,
    })
      .then((res) => {
        setData(res.results);
        setCount(res.count);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return { data, fetch: getData, isLoading, count };
}
