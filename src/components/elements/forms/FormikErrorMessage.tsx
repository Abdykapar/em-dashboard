/* eslint-disable @typescript-eslint/no-explicit-any */
import { Alert } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';

export default function FormikErrorMessage() {
  const data = useFormikContext<Record<string, any>>();
  const { errors } = data ?? {};
  console.log('errors', errors);
  return (
    <>
      <Alert severity='success'>This is a success Alert.</Alert>
      <Alert severity='info'>This is an info Alert.</Alert>
      <Alert severity='warning'>This is a warning Alert.</Alert>
      <Alert severity='error'>This is an error Alert.</Alert>
    </>
  );
}
