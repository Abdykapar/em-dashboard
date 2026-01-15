/* eslint-disable @typescript-eslint/no-explicit-any */

import { staffRequestList } from '@/services/staff-request.service';

import { useEffect, useState } from 'react';

export function useApplicationList(initialize: boolean = true) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: {
    floor?: number;
    limit?: number;
    offset?: number;
    search?: string;
    status?: string;
  }) => {
    setIsLoading(true);
    staffRequestList({ ...params, status: params?.status === 'all' ? '' : params?.status })
      .then((res: any) => {
        setData(res.results);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize) getData();
  }, []);

  return { data, fetch: getData, isLoading };
}
