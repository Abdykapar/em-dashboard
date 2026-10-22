import PrimaryButton from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseText from "@/components/elements/Texts";
import Edit2Icon from "@/components/icons/Edit2Icon";
import { NotificationIconV2 } from "@/components/icons/NotificationIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { ApiError } from "@/services/errors";
import {
  PaymentReminderStage,
  PaymentReminderTemplate,
  paymentReminderTemplates,
  updatePaymentReminderTemplate,
} from "@/services/notification.service";
import { useAppSelector } from "@/store/hooks";
import { isOwner } from "@/store/slices/userSlice";
import { Box, FormControlLabel, Radio, RadioGroup, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useEffect, useRef, useState } from "react";

const snackbarOrigin = { vertical: "top", horizontal: "right" } as const;

function errorMessage(err: unknown) {
  if (err instanceof ApiError && err.status === 400 && err.detail && typeof err.detail === "object") {
    const messages = Object.values(err.detail as Record<string, unknown>).flat().filter((m) => typeof m === "string");
    if (messages.length) return messages.join(" ");
  }
  return "Что-то пошло не так.";
}

export default function PaymentReminderForm() {
  const isSuperUser = useAppSelector(isOwner);
  const [templates, setTemplates] = useState<PaymentReminderTemplate[]>([]);
  const [stage, setStage] = useState<PaymentReminderStage | "">("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [saving, setSaving] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isSuperUser) return;
    paymentReminderTemplates()
      .then((result) => {
        setTemplates(result);
        if (result[0]) selectTemplate(result[0]);
      })
      .catch(() => enqueueSnackbar("Не удалось загрузить шаблоны напоминаний", { variant: "error", anchorOrigin: snackbarOrigin }));
  }, [isSuperUser]);

  function selectTemplate(template: PaymentReminderTemplate) {
    setStage(template.stage);
    setTitle(template.title);
    setBody(template.body);
  }

  async function handleSave() {
    if (!stage || saving) return;
    if (!title.trim() || !body.trim()) {
      enqueueSnackbar("Тема и текст не могут быть пустыми", { variant: "warning", anchorOrigin: snackbarOrigin });
      return;
    }
    setSaving(true);
    try {
      const updated = await updatePaymentReminderTemplate(stage, { title: title.trim(), body });
      setTemplates((previous) => previous.map((t) => (t.stage === updated.stage ? updated : t)));
      enqueueSnackbar("Шаблон уведомления сохранён", { variant: "success", anchorOrigin: snackbarOrigin });
    } catch (err) {
      enqueueSnackbar(errorMessage(err), { variant: "error", anchorOrigin: snackbarOrigin });
    } finally {
      setSaving(false);
    }
  }

  if (!isSuperUser) return "";

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Уведомления клиентам" Icon={<NotificationIconV2 />} />
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: "2rem" }}>
          <Stack spacing={2}>
            <Stack spacing={1}>
              <BaseText>Тема:</BaseText>
              <Box sx={{ position: "relative" }}>
                <input
                  ref={titleRef}
                  className="input-form"
                  placeholder="Напишите что нибудь"
                  maxLength={255}
                  value={title}
                  disabled={!stage}
                  onChange={(event) => setTitle(event.target.value)}
                  style={{ width: "100%", paddingRight: "3rem" }}
                />
                <Edit2Icon
                  width={20}
                  height={20}
                  onClick={() => titleRef.current?.focus()}
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", cursor: "pointer" }}
                />
              </Box>
            </Stack>
            <Stack spacing={1}>
              <BaseText>Текст для уведомления:</BaseText>
              <Box sx={{ position: "relative" }}>
                <textarea
                  ref={bodyRef}
                  className="textarea-form"
                  placeholder="Напишите что нибудь"
                  rows={6}
                  value={body}
                  disabled={!stage}
                  onChange={(event) => setBody(event.target.value)}
                  style={{ width: "100%", resize: "vertical", padding: "0.75rem 3rem 0.75rem 1rem" }}
                />
                <Edit2Icon
                  width={20}
                  height={20}
                  onClick={() => bodyRef.current?.focus()}
                  style={{ position: "absolute", right: 12, top: 12, cursor: "pointer" }}
                />
              </Box>
            </Stack>
          </Stack>
          <Stack justifyContent="space-between" spacing={2}>
            <RadioGroup
              value={stage}
              onChange={(event) => {
                const template = templates.find((t) => t.stage === event.target.value);
                if (template) selectTemplate(template);
              }}
            >
              {templates.map((template) => (
                <FormControlLabel
                  key={template.stage}
                  value={template.stage}
                  disabled={saving}
                  control={<Radio sx={template.is_overdue ? { color: "error.main", "&.Mui-checked": { color: "error.main" } } : undefined} />}
                  label={template.label}
                  sx={template.is_overdue ? { color: "error.main" } : undefined}
                />
              ))}
            </RadioGroup>
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <PrimaryButton label="Сохранить" onClick={handleSave} loading={saving} disabled={!stage} sx={{ minWidth: "150px" }} />
            </Box>
          </Stack>
        </Box>
      </Stack>
    </CardLayout>
  );
}
