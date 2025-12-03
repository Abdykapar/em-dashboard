import { UserInterface, usersList } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useUsersQuery() {
  const [data, setData] = useState<UserInterface[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setIsLoading(true);
    usersList({ exclude_clients: true })
      .then((res) => {
        setData(res.results);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return { data, fetch: getData, isLoading };
}
