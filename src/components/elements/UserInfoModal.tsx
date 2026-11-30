/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import RowInfo from "@/components/elements/RowInfo";
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import { PaymentScheduleTable } from "../pages/client/PaymentScheduleCard";
import PrimaryButton, { DarkButton } from "./buttons/Buttons";
import MessagesIcon from "../icons/MessagesIcon";
import { useClientQuery } from "@/hooks/service/useClientQuery";
import PaymentScheduleSkeleton from "./skeletons/PaymentScheduleSkeleton";
import { paymentAmount } from "@/utils/helpers";
import BaseInputForm from "./forms/BaseInputForm";
import { Sparkles } from "lucide-react";
import { generateUsername, updateUser } from "@/services/auth.service";
import { enqueueSnackbar } from "notistack";
import randomize from "randomatic";
import moment from "moment";

function ClientForm({ client, user_name }: { client: any; user_name: string }) {
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState(user_name);
  const [password, setPassword] = useState("");

  console.log("cliot", client);

  const handleGenerateUsername = async () => {
    try {
      const res = await generateUsername();
      setUsername(res.username);
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при генерации имени пользователя.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  };

  const generatePassword = () => {
    const word = randomize("Aa0", 8);
    setPassword(word);
  };

  const handleSave = async () => {
    console.log("sdasd", username, password, client);
    // if (!password || !username || client?.user) return;

    try {
      setLoading(true);
      await updateUser({ username, password }, client?.user);
      // fetchUser();
      enqueueSnackbar("Успешно сохранено", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при сохранение логин пароля", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack
      spacing={2}
      sx={{
        backgroundColor: "grey.100",
        borderRadius: "16px",
        padding: "16px 10px",
        maxWidth: "300px",
        color: "#fff",
      }}
    >
      <BaseInputForm
        fullWidth
        name="login"
        label="Логин:"
        SuffixIcon={() => (
          <Sparkles
            color="var(--mui-palette-warning-main)"
            width={"18px"}
            height={18}
          />
        )}
        handleSuffixClick={handleGenerateUsername}
        value={username}
        handleChange={(e) => setUsername(e.target.value)}
      />
      <BaseInputForm
        fullWidth
        label="Пароль:"
        SuffixIcon={() => (
          <Sparkles
            color="var(--mui-palette-warning-main)"
            width={"18px"}
            height={18}
          />
        )}
        name="password"
        handleSuffixClick={generatePassword}
        value={password}
        handleChange={(e) => setUsername(e.target.value)}
      />
      <DarkButton
        disabled={!password || !username}
        onClick={handleSave}
        label="Сохранить"
        loading={loading}
      />
    </Stack>
  );
}

export default function UserInfoModal({
  openModal,
  setOpenModal,
  data: client,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data?: any;
}) {
  const { data, fetch, isLoading } = useClientQuery(client?.id, false);

  const fetchUser = () => fetch(client.id);

  useEffect(() => {
    if (client?.id) {
      fetchUser();
    }
  }, [client]);

  const clientInfo = useMemo(() => {
    const totalPaid =
      data?.payment_schedules.reduce(
        (acc: number, schedule: any) =>
          acc + Number(schedule.amount_expense ?? 0),
        0,
      ) ?? 0;

    const percentagePaid = data?.total_amount
      ? Math.min((totalPaid / data.total_amount) * 100, 100).toFixed(2) + "%"
      : "0%";
    // Payment scheduled for today; otherwise the one in the current month.
    const today = moment().format("YYYY-MM-DD");
    const schedules: any[] = data?.payment_schedules ?? [];
    const currentSchedule =
      schedules.find((s) => s.payment_date === today) ??
      schedules.find((s) => moment(s.payment_date, "YYYY-MM-DD").isSame(today, "month"));

    return [
      { value1: "ФИО", value2: client?.full_name },
      { value1: "кв2:", value2: `${client?.square_meters} кв2м` },
      {
        value1: "мес. оплата:",
        value2: paymentAmount(currentSchedule?.amount_income ?? client?.monthly_payment),
      },
      { value1: "Номер:", value2: client?.phone_numbers?.join(", ") },
      { value1: "Общая сумма:", value2: paymentAmount(client?.total_amount) },
      { value1: "В процентах", value2: percentagePaid },
      { value1: "Менеджер:", value2: client?.manager },
      { value1: "Завершение:", value2: client?.completion_date },
    ];
  }, [
    client?.completion_date,
    client?.full_name,
    client?.manager,
    client?.monthly_payment,
    client?.phone_numbers,
    client?.square_meters,
    client?.total_amount,
    data?.payment_schedules,
    data?.total_amount,
  ]);

  const totalPaidItems = useMemo(() => {
    if (!data?.payment_schedules) return 0;
    return data.payment_schedules.reduce(
      (acc: number, schedule: any) =>
        acc + (schedule.status === "paid" ? 1 : 0),
      0,
    );
  }, [data]);

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      {isLoading ? (
        <PaymentScheduleSkeleton />
      ) : (
        <CardLayout>
          <Box
            sx={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "1fr 1fr",
              width: "60vw",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <Stack spacing={2}>
                <BigText>Информация</BigText>
                <RowInfo data={clientInfo} />
                <ClientForm
                  user_name={data?.user?.username ?? ""}
                  client={client}
                />
              </Stack>
              <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <PrimaryButton label="Напоминание" />
                <IconButton>
                  <MessagesIcon />
                </IconButton>
              </Box>
            </Box>
            <Stack spacing={2}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <BigText>График оплаты</BigText>
                <BaseText>
                  {totalPaidItems}/{data?.payment_schedules?.length ?? 0}
                </BaseText>
              </Box>
              <PaymentScheduleTable paymentSchedule={data?.payment_schedules} />
            </Stack>
          </Box>
        </CardLayout>
      )}
    </TransitionModal>
  );
}
