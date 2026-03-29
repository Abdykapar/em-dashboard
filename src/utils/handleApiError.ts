/* eslint-disable @typescript-eslint/no-explicit-any */

import { enqueueSnackbar } from 'notistack';

const ERROR_KEYS = [{ key: 'non_field_errors', message: 'Квартира с таким номером уже существует' }];

export default function handleApiError(error: any) {
  const err = ERROR_KEYS.find((e) => error?.detail?.[e.key]);
  console.log('handleApiError', error, err);
  if (err) {
    enqueueSnackbar(err.message, {
      variant: "error",
      anchorOrigin: { vertical: "top", horizontal: "right" }
    });
  } else {
    enqueueSnackbar("Что-то пошло не так", {
      variant: "error",
      anchorOrigin: { vertical: "top", horizontal: "right" }
    });
  }
}
