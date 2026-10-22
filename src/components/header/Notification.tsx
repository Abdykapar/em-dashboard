"use client";

import { useState } from "react";
import {
  Alert,
  Backdrop,
  Badge,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  IconButton,
  MenuItem,
  Modal,
  Stack,
  TextField,
  Tooltip,
} from "@mui/material";
import { Check, X } from "lucide-react";
import NotificationIcon, {
  NotificationIconV2,
} from "../icons/NotificationIcon";
import ContainerTitle from "../elements/ContainerTitle";
import TaskIcon from "../icons/TaskIcon";
import TrashIcon from "../icons/TrashIcon";
import BaseText, { BaseText2, BaseTextSmall } from "../elements/Texts";
import { useNotifications } from "@/hooks/service/useNotifications";
import {
  deleteAllNotifications,
  deleteNotification,
  getNotification,
  markAllNotificationsRead,
  markNotificationRead,
  NotificationFilters,
  NotificationInterface,
} from "@/services/notification.service";

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Bishkek",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export default function Notification() {
  const [show, setShow] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [filters, setFilters] = useState<NotificationFilters>({});
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const [selected, setSelected] = useState<NotificationInterface | null>(null);
  const { items, count, unreadCount, loading, error, load, refreshCount } =
    useNotifications(show, filters);

  async function act(action: () => Promise<unknown>) {
    if (busy || loading) return;
    setBusy(true);
    setActionError("");
    try {
      await action();
      await Promise.all([load(), refreshCount()]);
    } catch {
      setActionError("Не удалось выполнить действие. Попробуйте ещё раз.");
    } finally {
      setBusy(false);
    }
  }

  async function view(item: NotificationInterface) {
    await act(async () => {
      const detail = await getNotification(item.id);
      const read = detail.is_read
        ? detail
        : await markNotificationRead(detail.id);
      setSelected(read);
    });
  }

  return (
    <Box className="notification">
      <IconButton
        className="notification__button"
        aria-label={`Уведомления, непрочитанных: ${unreadCount}`}
        onClick={() => setShow(true)}
      >
        <Badge badgeContent={unreadCount} color="error" max={99}>
          <NotificationIcon />
        </Badge>
      </IconButton>
      <Modal
        open={show}
        onClose={() => setShow(false)}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        aria-labelledby="notifications-title"
      >
        <Fade in={show}>
          <Box
            className="notification__content"
            sx={{
              width: { xs: "calc(100% - 32px)", sm: 360 },
              maxWidth: "calc(100% - 32px)",
            }}
          >
            <Stack spacing={2}>
              <Box
                sx={{
                  position: "sticky",
                  top: 0,
                  bgcolor: "background.paper",
                  pt: 1,
                  pb: 1,
                  zIndex: 1,
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Box id="notifications-title">
                    <ContainerTitle
                      base
                      title="Уведомления"
                      Icon={<NotificationIconV2 />}
                    />
                  </Box>
                  <Stack direction="row">
                    <Tooltip title="Прочитать все">
                      <span>
                        <IconButton
                          aria-label="Прочитать все"
                          disabled={busy || loading || !unreadCount}
                          onClick={() => void act(markAllNotificationsRead)}
                        >
                          <TaskIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Удалить все">
                      <span>
                        <IconButton
                          aria-label="Удалить все уведомления"
                          disabled={busy || loading || !count}
                          onClick={() => setConfirmDelete(true)}
                        >
                          <TrashIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    {/* <IconButton aria-label="Закрыть уведомления" onClick={() => setShow(false)}><X size={20} /></IconButton> */}
                  </Stack>
                </Stack>
                {/* <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <TextField select size="small" label="Статус" fullWidth value={filters.is_read === undefined ? 'all' : String(filters.is_read)} disabled={busy} onChange={(event) => setFilters((previous) => ({ ...previous, is_read: event.target.value === 'all' ? undefined : event.target.value === 'true' }))}>
                    <MenuItem value="all">Все</MenuItem><MenuItem value="false">Непрочитанные</MenuItem><MenuItem value="true">Прочитанные</MenuItem>
                  </TextField>
                  <TextField select size="small" label="Тип" fullWidth value={filters.kind ?? 'all'} disabled={busy} onChange={(event) => setFilters((previous) => ({ ...previous, kind: event.target.value === 'all' ? undefined : event.target.value as NotificationFilters['kind'] }))}>
                    <MenuItem value="all">Все</MenuItem><MenuItem value="BROADCAST">Рассылки</MenuItem><MenuItem value="PAYMENT_REMINDER">Оплата</MenuItem>
                  </TextField>
                </Stack> */}
              </Box>
              {(error || actionError) && (
                <Alert
                  severity="error"
                  action={
                    error ? (
                      <Button
                        color="inherit"
                        size="small"
                        disabled={loading || busy}
                        onClick={() => void load()}
                      >
                        Повторить
                      </Button>
                    ) : undefined
                  }
                >
                  {actionError || error}
                </Alert>
              )}
              {!loading && !error && !items.length && (
                <BaseText2
                  sxStyle={{
                    textAlign: "center",
                    py: 4,
                    color: "text.secondary",
                  }}
                >
                  Уведомлений пока нет
                </BaseText2>
              )}
              <Stack spacing={1} aria-busy={loading || busy}>
                {items.map((item) => (
                  <Stack
                    key={item.id}
                    spacing={1}
                    sx={{
                      p: "12px 8px",
                      borderRadius: 1,
                      bgcolor: item.is_read ? "transparent" : "action.hover",
                      borderLeft: "3px solid",
                      borderColor: item.is_read
                        ? "transparent"
                        : "primary.main",
                    }}
                  >
                    <Button
                      onClick={() => void view(item)}
                      disabled={busy || loading}
                      sx={{
                        p: 0,
                        justifyContent: "flex-start",
                        textAlign: "left",
                        textTransform: "none",
                        overflowWrap: "anywhere",
                      }}
                    >
                      <BaseText
                        sxStyle={{
                          color: "primary.main",
                          fontWeight: item.is_read ? 400 : 600,
                        }}
                      >
                        {item.title}
                      </BaseText>
                    </Button>
                    <BaseText2
                      sxStyle={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                        lineHeight: 1.5,
                      }}
                    >
                      {item.body}
                    </BaseText2>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <BaseTextSmall>
                        {dateFormatter.format(new Date(item.created))}
                      </BaseTextSmall>
                      <Stack direction="row">
                        {!item.is_read && (
                          <Tooltip title="Отметить прочитанным">
                            <span>
                              <IconButton
                                size="small"
                                aria-label={`Прочитать: ${item.title}`}
                                disabled={busy || loading}
                                onClick={() =>
                                  void act(() => markNotificationRead(item.id))
                                }
                              >
                                <Check size={18} />
                              </IconButton>
                            </span>
                          </Tooltip>
                        )}
                        <Tooltip title="Удалить">
                          <span>
                            <IconButton
                              size="small"
                              aria-label={`Удалить: ${item.title}`}
                              disabled={busy || loading}
                              onClick={() =>
                                void act(() => deleteNotification(item.id))
                              }
                            >
                              <TrashIcon width={18} height={18} />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </Stack>
                    </Stack>
                  </Stack>
                ))}
              </Stack>
              {loading && (
                <Box
                  role="status"
                  aria-label="Загрузка уведомлений"
                  sx={{ textAlign: "center", py: 2 }}
                >
                  <CircularProgress size={24} />
                </Box>
              )}
              {items.length < count && (
                <Button
                  disabled={loading || busy}
                  onClick={() => void load(items.length)}
                >
                  Загрузить ещё
                </Button>
              )}
            </Stack>
          </Box>
        </Fade>
      </Modal>
      <Dialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        aria-labelledby="delete-notifications-title"
      >
        <DialogTitle id="delete-notifications-title">
          Удалить все уведомления?
        </DialogTitle>
        <DialogContent>
          Будут удалены все ваши уведомления, включая скрытые фильтрами.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDelete(false)}>Отмена</Button>
          <Button
            color="error"
            disabled={busy || loading}
            onClick={() => {
              setConfirmDelete(false);
              void act(deleteAllNotifications);
            }}
          >
            Удалить все
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="notification-detail-title"
      >
        <DialogTitle id="notification-detail-title">
          {selected?.title}
        </DialogTitle>
        <DialogContent
          sx={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
        >
          {selected?.body}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)}>Закрыть</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
