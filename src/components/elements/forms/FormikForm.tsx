/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Form, Formik } from "formik";
import React from "react";

export default function FormikForm({
  init,
  schema,
  handleSubmit,
  children,
}: {
  init: any;
  schema?: any;
  handleSubmit: (values: any, others: any) => void;
  children: React.ReactNode;
}) {
  const validationSchema =
    typeof schema === "function" || typeof schema?.validate === "function"
      ? schema
      : undefined;

  return (
    <Formik
      initialValues={init}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ handleSubmit: _handleSubmit, errors }) => {
        console.log('errors', errors);
        return <Form onSubmit={_handleSubmit}>{children}</Form>;
      }}
    </Formik>
  );
}
