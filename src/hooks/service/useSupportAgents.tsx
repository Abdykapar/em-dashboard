/* eslint-disable @typescript-eslint/no-explicit-any */
import { getSupportAgents } from "@/services/support-agent.service";
import { useEffect, useState } from "react";

export function useSupportAgents(init: boolean = true) {
  const [data, setData] = useState<any[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);

  const getData = (params?: { page?: number; pageSize?: number }) => {
    const { page = 0, pageSize = 10 } = params ?? {};
    setCurrentPage(page + 1);
    setIsLoading(true);
    getSupportAgents({ offset: page * pageSize, limit: pageSize })
      .then((res: any) => {
        setData(res.results ?? []);
        setCount(res.count ?? 0);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    if (init) getData();
  }, []);

  return { data, fetch: getData, count, isLoading, currentPage };
}
