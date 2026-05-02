/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@mui/material";
import React from "react";

export default function PrimaryButton({ label, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="primary-btn">
      {label}
    </Button>
  );
}
export function PrimaryIconButton({ children, ...props }: any) {
  return (
    <Button loadingPosition="end" className="primary-icon-btn" {...props}>
      {children}
    </Button>
  );
}
export function WhiteIconButton({ children, ...props }: any) {
  return (
    <Button loadingPosition="end" className="white-icon-btn" {...props}>
      {children}
    </Button>
  );
}
export function GreenButton({ label, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="green-btn">
      {label}
    </Button>
  );
}
export function WhiteButton({ label, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="white-btn">
      {label}
    </Button>
  );
}
export function GreyOutlineButton({ label, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="grey-outline-btn">
      {label}
    </Button>
  );
}
export function RedButton({ label, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="red-btn">
      {label}
    </Button>
  );
}
export function TextButton({ label, ...props }: any) {
  return (
    <Button
      loadingPosition="end"
      {...props}
      className="text-btn"
      variant="text"
    >
      {label}
    </Button>
  );
}
export function SecondaryButton({ label, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="secondary-btn">
      {label}
    </Button>
  );
}
export function BlackButton({ label, children, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="black-btn">
      {children || label}
    </Button>
  );
}
export function DarkButton({ label, children, ...props }: any) {
  return (
    <Button loadingPosition="end" {...props} className="dark-btn">
      {children || label}
    </Button>
  );
}
