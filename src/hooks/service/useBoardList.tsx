/* eslint-disable @typescript-eslint/no-explicit-any */
import { boardsList } from "@/services/tasks.service";
import { useEffect, useState } from "react";

export function useBoardList(init = true) {
  const [data, setData] = useState<any[] | []>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);

  const getData = (params?: { is_personal?: boolean; search?: string; page?: number; pageSize?: number }) => {
    const { is_personal, search, page = 0, pageSize = 10 } = params ?? {};
    setCurrentPage(page + 1);
    setIsLoading(true);
    setData([]);
    boardsList({
      is_personal: is_personal,
      limit: pageSize,
      search,
      offset: page * pageSize
    })
      .then((res) => {
        setData(res.results);
        setCount(res.count);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    if (init) getData();
  }, []);

  return { data, fetch: getData, count, isLoading, currentPage };
}
