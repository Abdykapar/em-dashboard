import { getUser, UserInterface } from '@/services/user.service';
import { useEffect, useState } from 'react';

export function useSingleUser(id: string | null) {
  const [data, setData] = useState<UserInterface | null>(null);

  useEffect(() => {
    if (id) getData(id);
  }, []);

  const getData = (id: string) => {
    getUser(id).then((res) => {
      setData(res);
    });
  };

  return { data, fetch: getData };
}
