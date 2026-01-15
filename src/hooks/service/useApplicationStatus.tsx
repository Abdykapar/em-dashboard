/* eslint-disable @typescript-eslint/no-explicit-any */
import { archiveStaffRequest, updateStaffRequest } from "@/services/staff-request.service";
import handleApiError from "@/utils/handleApiError";
import { enqueueSnackbar } from "notistack";
import { useCallback, useState } from "react";

export default function useApplicationStatus(item: any, fetchApplications: () => void) {
  const [isLoading, setIsLoading] = useState(false);

  const handleStatus = useCallback(
    (status: string) => {
      setIsLoading(true);
      updateStaffRequest({ status }, item.id)
        .then(() => {
          enqueueSnackbar("Заявка успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });
          fetchApplications();
        })
        .catch((err) => {
          handleApiError(err);
        })
        .finally(() => setIsLoading(false));
    },
    [fetchApplications, item.id]
  );

  const handleArchive = useCallback(() => {
    setIsLoading(true);
    archiveStaffRequest(item.id)
      .then(() => {
        enqueueSnackbar("Заявка успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
        fetchApplications();
      })
      .catch((err) => {
        handleApiError(err);
      })
      .finally(() => setIsLoading(false));
  }, [fetchApplications, item.id]);

  return {
    handleStatus,
    handleArchive,
    isLoading
  };
}
