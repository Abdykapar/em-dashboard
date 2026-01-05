import { UserInterface, usersList } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useUsersQuery() {
  const [data, setData] = useState<UserInterface[]>([]);
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getData();
  }, []);

  const getData = (params?: {
    exclude_clients?: boolean;
    page?: number;
    pageSize?: number;
    status?: string;
  }) => {
    const { exclude_clients = true, page = 0, pageSize = 10, status } = params ?? {};
    setIsLoading(true);
    usersList({
      exclude_clients,
      limit: pageSize,
      offset: page * pageSize,
      status: status === 'all' ? '' : status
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
