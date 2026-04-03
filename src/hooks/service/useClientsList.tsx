import { ClientInterface, clientList } from "@/services/user.service";
import { useEffect, useState } from "react";

export function useClientsList(
  init = true,
  mainParams?: { pageSize?: number },
) {
  const [data, setData] = useState<ClientInterface[] | []>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);

  const getData = (params?: {
    status?: string;
    search?: string;
    page?: number;
    pageSize?: number;
    data_source?: string;
    sort?: string;
    append?: boolean;
  }) => {
    const {
      status,
      search,
      page = 0,
      pageSize = 50,
      data_source,
      sort = "",
      append = false,
    } = params ?? {};
    console.log(params);
    setCurrentPage(page + 1);
    setIsLoading(true);
    if (!append) {
      setData([]);
    }
    clientList({
      payment_status: status === "all" ? "" : status,
      limit: pageSize,
      search,
      offset: page * pageSize,
      data_source: data_source === "all" ? "" : data_source,
      ordering: sort,
    })
      .then((res) => {
        setData((prev) => (append ? [...prev, ...res.results] : res.results));
        setCount(res.count);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    if (init) getData(mainParams);
  }, []);

  return { data, fetch: getData, count, isLoading, currentPage };
}
