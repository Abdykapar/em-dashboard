/* eslint-disable @typescript-eslint/no-explicit-any */
import { conversationMessages } from "@/services/conversation.service";
import { useEffect, useState } from "react";

export function useConversationMessages(pk: string | null, params?: any, initialize: boolean = true) {
  const [data, setData] = useState<any[]>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getData = (params?: any) => {
    setIsLoading(true);
    conversationMessages(pk ?? "", params)
      .then((res: any) => {
        setData(res.results);
        setCount(res.count);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (initialize && pk) getData(params);
  }, []);

  return { data, fetch: getData, isLoading, count };
}
