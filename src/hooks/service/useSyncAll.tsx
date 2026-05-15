/* eslint-disable @typescript-eslint/no-explicit-any */
import { getSync, syncAll } from "@/services/auth.service";
import { useAppDispatch } from "@/store/hooks";
import { setSyncData } from "@/store/slices/userSlice";
import { enqueueSnackbar } from "notistack";
import { useState } from "react";

const POLL_INTERVAL = 2000;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function useSyncAll() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const appDispatch = useAppDispatch();

  const getData = async () => {
    setIsLoading(true);
    try {
      const res = await syncAll({ sync_all: true });
      const runId = res?.run_id;

      if (!runId) {
        throw new Error("Sync run id not found");
      }

      while (true) {
        const syncData = await getSync(runId);
        const status = syncData?.status?.toLowerCase?.();

        if (status === "success") {
          setData(syncData);
          appDispatch(setSyncData(syncData));
          return;
        }

        if (status === "failed") {
          enqueueSnackbar(syncData?.error || syncData?.message || "Ошибка при синхронизации", {
            variant: "error"
          });
          return;
        }

        await wait(POLL_INTERVAL);
      }
    } catch (error) {
      console.error("Error fetching sync data:", error);
      enqueueSnackbar("Ошибка при синхронизации", {
        variant: "error"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return { data, fetch: getData, isLoading, setData };
}
