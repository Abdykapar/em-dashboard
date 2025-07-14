"use client";

import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import BaseText, { BaseText2 } from "../Texts";
import PrimaryButton, { SecondaryButton } from "../buttons/Buttons";
import FilterIcon from "@/components/icons/FilterIcon";
import PeopleIcon from "@/components/icons/PeopleIcon";
import CloseSquare from "@/components/icons/CloseSquare";
import UserRating from "../UserRating";
import { useRouter } from "next/navigation";

function UserInfo({ rating }: { rating?: boolean }) {
  return (
    <Box sx={{ display: "flex", gap: "40px" }}>
      <img
        className='profile-card__avatar'
        src='https://media.istockphoto.com/id/1682296067/photo/happy-studio-portrait-or-professional-man-real-estate-agent-or-asian-businessman-smile-for.jpg?s=612x612&w=0&k=20&c=9zbG2-9fl741fbTWw5fNgcEEe4ll-JegrGlQQ6m54rg='
      />
      <Stack spacing={2}>
        <Stack spacing={1}>
          <BaseText2>ФИО:</BaseText2>
          <BaseText>Анна Де Армас</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Должность:</BaseText2>
          <BaseText>Бухгалтер</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Зарплата:</BaseText2>
          <BaseText>68 000 сом</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Номер Тел:</BaseText2>
          <BaseText>+996 555 555 555</BaseText>
        </Stack>
      </Stack>
      <Stack spacing={2}>
        {rating && (
          <Stack spacing={1}>
            <BaseText2>Бал:</BaseText2>
            <UserRating title='8.5' />
          </Stack>
        )}
        <Stack spacing={1}>
          <BaseText2>Сделки за март:</BaseText2>
          <BaseText>3</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>Сделки за весь период:</BaseText2>
          <BaseText>15</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>В рейтинге за март:</BaseText2>
          <BaseText>4</BaseText>
        </Stack>
        <Stack spacing={1}>
          <BaseText2>В рейтинге за весь период:</BaseText2>
          <BaseText>6</BaseText>
        </Stack>
      </Stack>
    </Box>
  );
}

export default function ProfileCard() {
  const router = useRouter();
  return (
    <div className='profile-card'>
      <UserInfo />

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "flex-end" }}>
          <IconButton onClick={() => router.push("/admin/funnel")}>
            <FilterIcon color='var(--mui-palette-info-main)' />
          </IconButton>
          <IconButton>
            <PeopleIcon />
          </IconButton>
        </Box>
        <Stack spacing={1}>
          <PrimaryButton label='Активировать' />
          <SecondaryButton label='Удалить' />
        </Stack>
      </Box>
    </div>
  );
}

export function ProfileModalCard({ close }: { close: () => void }) {
  return (
    <div className='profile-card'>
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <UserInfo rating />
        <IconButton onClick={close} sx={{ mt: "-10px" }}>
          <CloseSquare />
        </IconButton>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "flex-end" }}>
          <IconButton>
            <FilterIcon color='var(--mui-palette-info-main)' />
          </IconButton>
          <IconButton>
            <PeopleIcon />
          </IconButton>
        </Box>
      </Box>
    </div>
  );
}
