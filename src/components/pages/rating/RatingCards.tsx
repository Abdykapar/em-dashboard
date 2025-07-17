import { BigText } from "@/components/elements/Texts";
import { UserAvatarMedium } from "@/components/elements/UserAvatar";
import UserRating from "@/components/elements/UserRating";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

const userList = [
  {
    no: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            backgroundColor: "info.main",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
          }}
        >
          1
        </Box>
      </Box>
    ),
    avatar: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserAvatarMedium title='Анна Де Армас' />
      </Box>
    ),
    transactions: 3,
    rating: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserRating title='8.5' />
      </Box>
    ),
  },
  {
    no: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            backgroundColor: "info.main",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
          }}
        >
          1
        </Box>
      </Box>
    ),
    avatar: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserAvatarMedium title='Анна Де Армас' />
      </Box>
    ),
    transactions: 3,
    rating: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserRating title='8.5' />
      </Box>
    ),
  },
  {
    no: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            backgroundColor: "info.main",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
          }}
        >
          1
        </Box>
      </Box>
    ),
    avatar: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserAvatarMedium title='Анна Де Армас' />
      </Box>
    ),
    transactions: 3,
    rating: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserRating title='8.5' />
      </Box>
    ),
  },
  {
    no: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            backgroundColor: "info.main",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
          }}
        >
          1
        </Box>
      </Box>
    ),
    avatar: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserAvatarMedium title='Анна Де Армас' />
      </Box>
    ),
    transactions: 3,
    rating: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserRating title='8.5' />
      </Box>
    ),
  },
  {
    no: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            backgroundColor: "info.main",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
          }}
        >
          1
        </Box>
      </Box>
    ),
    avatar: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserAvatarMedium title='Анна Де Армас' />
      </Box>
    ),
    transactions: 3,
    rating: (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <UserRating title='8.5' />
      </Box>
    ),
  },
];

function RatingCard({ title }: { title: string }) {
  return (
    <CardLayout>
      <Stack spacing={3}>
        <BigText>{title}</BigText>

        <table className='rating_table'>
          <thead>
            <tr>
              <th>№</th>
              <th>ФИО</th>
              <th>Сделки</th>
              <th>Оценка</th>
            </tr>
          </thead>

          <tbody>
            {userList.map((u, index) => (
              <tr key={index}>
                <td>{u.no}</td>
                <td>{u.avatar}</td>
                <td>{u.transactions}</td>
                <td>{u.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Stack>
    </CardLayout>
  );
}

export default function RatingCards() {
  return (
    <Box sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}>
      <RatingCard title='Весь период' />
      <RatingCard title='Март' />
    </Box>
  );
}
