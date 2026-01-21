/* eslint-disable @typescript-eslint/no-explicit-any */

import { staffRequestList } from '@/services/staff-request.service';
// import { APPLICATION_STATUSES } from "@/utils/contstants";

import { useCallback, useEffect, useState } from "react";

export function useApplicationList(initialize: boolean = true) {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  // const [pending, setPending] = useState([]);
  // const [archived, setArchived] = useState([]);
  // const [rejected, setRejected] = useState([]);
  // const [approved, setApproved] = useState([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = useCallback(
    (params?: {
      floor?: number;
      pageSize?: number;
      page?: number;
      search?: string;
      status?: string;
      append?: boolean;
    }) => {
      const { pageSize = 10, page = 0, append = false } = params ?? {};
      setIsLoading(true);
      if (!append) {
        setData([]);
      }
      staffRequestList({
        ...params,
        status: params?.status === "all" ? "" : params?.status,
        offset: page * pageSize,
        limit: pageSize
      })
        .then((res: any) => {
          setCurrentPage(page + 1);

          // if (params?.status == APPLICATION_STATUSES.APPROVED) {
          //   setApproved(res.results);
          // }
          // if (params?.status == APPLICATION_STATUSES.REJECTED) {
          //   setRejected(res.results);
          // }
          // if (params?.status == APPLICATION_STATUSES.ARCHIVED) {
          //   setArchived(res.results);
          // }
          // if (params?.status == APPLICATION_STATUSES.PENDING) {
          //   setPending(res.results);
          // }
          setData((prev) => (append ? [...prev, ...res.results] : res.results));
          setHasNext(!!res.next);
          setHasPrev(!!res.prev);
        })
        .finally(() => {
          setIsLoading(false);
        });
    },
    []
  );

  useEffect(() => {
    if (initialize) getData();
  }, [getData, initialize]);

  return { data, fetch: getData, isLoading, currentPage, hasNext, hasPrev, setData };
}
