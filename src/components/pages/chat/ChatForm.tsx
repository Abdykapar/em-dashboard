"use client";

import BaseText, { BaseText2 } from "@/components/elements/Texts";
import ChatDoubleCheck from "@/components/icons/ChatDoubleCheck";
import EmojiHappy from "@/components/icons/EmojiHappy";
import PaperClipIcon from "@/components/icons/PaperClipIcon";
import SendIcon from "@/components/icons/SendIcon";
import { Avatar, Box, IconButton, Stack } from "@mui/material";
import React from "react";

function ChatSubmitForm() {
  return (
    <form>
      <Box className='chat-submit-form'>
        <Box className='chat-submit-icons-before'>
          <IconButton>
            <PaperClipIcon />
          </IconButton>
          <IconButton>
            <EmojiHappy />
          </IconButton>
        </Box>
        <Box className='chat-submit-icons-after'>
          <IconButton type='submit'>
            <SendIcon />
          </IconButton>
        </Box>
        <input />
      </Box>
    </form>
  );
}

function ChatMessage({ align = "left" }: { align?: string }) {
  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        justifyContent: align === 'left' ? 'flex-start' : 'flex-end',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: '1rem',
          alignItems: 'flex-end',
          maxWidth: '330px',
          flexDirection: align === 'left' ? 'row' : 'row-reverse',
        }}
      >
        <Avatar
          sx={{ width: 40, height: 40 }}
          src={
            'https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_hybrid&w=740'
          }
        />

        <Box className='chat-message-body'>
          <BaseText>Фамилия имя</BaseText>
          <BaseText2>
            Lorem Ipsum has been the industry&apos;s standard dummy text ever
            since the 1500s, 
          </BaseText2>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <BaseText2>12:53</BaseText2>
            <ChatDoubleCheck />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default function ChatForm() {
  return (
    <Box className='chat-form'>
      <Box className='chat-form-header'>
        <Avatar
          sx={{ width: 24, height: 24 }}
          src={
            "https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_hybrid&w=740"
          }
        />
        <BaseText>Анна де Армас</BaseText>
      </Box>

      <Box className='chat-form-body'>
        <Stack
          spacing={2.5}
          sx={{ overflow: "auto", paddingY: "24px", paddingRight: "24px" }}
        >
          <ChatMessage />
          <ChatMessage />
          <ChatMessage />
          <ChatMessage align='right' />
          <ChatMessage align='right' />
          <ChatMessage align='right' />
          <ChatMessage align='right' />
        </Stack>

        <ChatSubmitForm />
      </Box>
    </Box>
  );
}
