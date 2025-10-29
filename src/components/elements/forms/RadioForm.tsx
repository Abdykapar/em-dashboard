/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { getIn, useFormikContext } from "formik";
import React from "react";

export default function RadioForm({
  options,
  Wrapper,
  name,
}: {
  options: { key: string; title: string }[];
  Wrapper?: React.ElementType;
  name?: string;
}) {
  const { values, setFieldValue } =
    useFormikContext<Record<string, any>>() || {};

  const fieldValue = name ? getIn(values, name) : undefined;

  return (
    <RadioGroup
      aria-labelledby="demo-radio-buttons-group-label"
      value={fieldValue ?? ""}
      name={name || undefined}
      onChange={(e) => {
        if (!name || !setFieldValue) return;
        setFieldValue(name || "", e.target.value);
      }}
    >
      {options.map((option, index) =>
        Wrapper ? (
          <Wrapper key={index} value={option?.key || option}>
            <FormControlLabel
              value={option?.key || option}
              control={<Radio />}
              label={option.title}
            />
          </Wrapper>
        ) : (
          <FormControlLabel
            key={index}
            value={option?.key || option}
            control={<Radio />}
            label={option.title}
          />
        )
      )}
    </RadioGroup>
  );
}
