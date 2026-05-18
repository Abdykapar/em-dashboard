/* eslint-disable @typescript-eslint/no-explicit-any */
import { updateUser } from '@/services/auth.service';
import { enqueueSnackbar } from 'notistack';
import { useCallback, useState } from 'react';

export default function useUpdateUser() {
  const [isLoading, setIsLoading] = useState(false);
  const updateStatus = useCallback((params: any, id: string) => {
    setIsLoading(true);
    return updateUser(params, id)
      .then(() => {
        enqueueSnackbar("Профиль успешно обновлен", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      })
      .catch(() => {
        enqueueSnackbar("Ошибка при обновлении профиля", {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return { updateStatus, isLoading };
}
