import { dataSource, SourceInterface } from "@/services/building.service";
import { ClientInterface, clientList } from "@/services/user.service";
import { useEffect, useState } from "react";

export function useSourceList(init = true) {
  const [data, setData] = useState<SourceInterface[] | []>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);

  const getData = (params?: {
    status?: string;
    search?: string;
    page?: number;
    pageSize?: number;
  }) => {
    const { status, search, page = 0, pageSize = 100 } = params ?? {};
    setCurrentPage(page + 1);
    setIsLoading(true);
    setData([]);
    dataSource({
      payment_status: status,
      limit: pageSize,
      search,
      offset: page * pageSize,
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
