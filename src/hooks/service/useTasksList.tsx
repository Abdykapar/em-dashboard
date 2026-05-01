/* eslint-disable @typescript-eslint/no-explicit-any */
import { tasksList } from "@/services/tasks.service";
import { useEffect, useState } from "react";

export function useTasksList(params?: any, initialize: boolean = true) {
  const [data, setData] = useState<any[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);

  const getData = (params?: any) => {
    const { page = 0, pageSize = 10000, ...rest } = params ?? {};
    setCurrentPage(page + 1);
    setIsLoading(true);
    tasksList({ ...rest, offset: page * pageSize, limit: pageSize })
      .then((res: any) => {
        setData(res.results);
        setCount(res.count);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData(params);
  }, []);

  return { data, fetch: getData, isLoading, count, currentPage };
}
