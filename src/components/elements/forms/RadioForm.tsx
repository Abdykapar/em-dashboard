"use client";

import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import React from "react";

export default function RadioForm({
  options,
  Wrapper,
  name,
  handleChange,
  value,
}: {
  options: { key: string; title: string }[];
  Wrapper?: React.ElementType;
  name?: string;
  handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
}) {
  return (
    <RadioGroup
      aria-labelledby='demo-radio-buttons-group-label'
      defaultValue={value}
      name={name}
      onChange={handleChange}
    >
      {options.map((option, index) =>
        Wrapper ? (
          <Wrapper key={index}>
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
