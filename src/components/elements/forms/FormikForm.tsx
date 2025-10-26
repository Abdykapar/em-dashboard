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
  schema: any;
  handleSubmit: (values: any) => void;
  children: React.ReactNode;
}) {
  return (
    <Formik
      initialValues={init}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      {({ handleSubmit: _handleSubmit, errors, values }) => {
        console.log("Errors", errors, values);
        return <Form onSubmit={_handleSubmit}>{children}</Form>;
      }}
    </Formik>
  );
}
