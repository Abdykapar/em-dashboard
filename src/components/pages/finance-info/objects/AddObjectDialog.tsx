"use client";

import React, { useState } from "react";
import { enqueueSnackbar } from "notistack";
import { uid } from "../utils";
import FiDialog, { FormFooter } from "../forms/FiDialog";
import { Field, fieldClass } from "../forms/fields";
import { ImageIcon } from "../shared/icons";
import { LocalObject } from "../hooks/FinanceInfoStore";

/** Adds an object locally (name + optional photo). */
export default function AddObjectDialog({ onClose, onSave }: { onClose: () => void; onSave: (o: LocalObject) => void }) {
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string>();
  const [tried, setTried] = useState(false);
  const nameErr = tried && !name.trim() ? "Введите название объекта" : "";

  const pickPhoto = (file?: File) => {
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(file ? URL.createObjectURL(file) : undefined);
  };

  const save = () => {
    setTried(true);
    if (!name.trim()) return;
    onSave({ id: uid("obj_"), name: name.trim(), photo });
    enqueueSnackbar(`Объект «${name.trim()}» добавлен`, { variant: "success" });
  };

  return (
    <FiDialog open onClose={onClose} title="Новый объект" subtitle="Жилой комплекс, дом или другой объект строительства"
      footer={<FormFooter onCancel={onClose} onSubmit={save} submitLabel="Добавить" />}>
      <div className="form-row">
        <Field label="Название" required error={nameErr}>
          <input autoFocus className={fieldClass("form-input", nameErr)} value={name} onChange={(e) => setName(e.target.value)} placeholder="Например: Береке" />
        </Field>
      </div>
      <Field label="Фото">
        <label className="photo-picker">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {photo ? <img src={photo} alt="" /> : <><ImageIcon /><span>Выбрать изображение</span></>}
          <input type="file" accept="image/*" hidden onChange={(e) => pickPhoto(e.target.files?.[0])} />
        </label>
      </Field>
    </FiDialog>
  );
}
