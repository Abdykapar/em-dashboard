"use client";

import React from "react";
import Dialog from "@mui/material/Dialog";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  width?: number;
  steps?: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}

/** MUI Dialog styled like the design; the paper carries the page's scoped theme class. */
export default function FiDialog({ open, onClose, title, subtitle, width = 520, steps, footer, children }: Props) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      slotProps={{ paper: { className: "fi-page fi-dialog", sx: { width, maxWidth: "calc(100vw - 32px)", maxHeight: "calc(100vh - 48px)", m: 2 } } }}
    >
      <div className="modal-head">
        <div>
          <div className="modal-title">{title}</div>
          {subtitle && <div className="modal-subtitle">{subtitle}</div>}
        </div>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">×</button>
      </div>
      {steps}
      <div className="modal-body">{children}</div>
      <div className="modal-foot">{footer}</div>
    </Dialog>
  );
}

/** Standard "Отмена" + primary action footer. */
export function FormFooter({ onCancel, onSubmit, submitLabel, variant = "save" }: {
  onCancel: () => void;
  onSubmit: () => void;
  submitLabel: React.ReactNode;
  variant?: "save" | "red";
}) {
  return (
    <>
      <button className="btn-ghost" onClick={onCancel}>Отмена</button>
      <button className={"btn-" + variant} onClick={onSubmit}>{submitLabel}</button>
    </>
  );
}
