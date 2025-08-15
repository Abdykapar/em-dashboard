import PrimaryButton from '@/components/elements/buttons/Buttons';
import InputForm from '@/components/elements/forms/InputForm';
import { BaseText2 } from '@/components/elements/Texts';
import EyeSlashIcon from '@/components/icons/EyeSlashIcon';
import SmsIcon from '@/components/icons/SmsIcon';
import { Box, Stack } from '@mui/material';
import React from 'react';

export default function page() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 'auto',
        height: '100vh',
        width: '100%',
        padding: '24px',
        background: '#fff',
      }}
    >
      <form className='login-form'>
        <Stack spacing={3}>
          <div className='login__logo'>EM16</div>
          <InputForm
            fullWidth
            label='E-mail'
            placeholder='anadearmas@gmail.com'
            SuffixIcon={SmsIcon}
          />
          <InputForm
            fullWidth
            label='Password'
            placeholder='Enter your password'
            SuffixIcon={EyeSlashIcon}
          />

          <PrimaryButton label='Log in' />

          <BaseText2>
            Did you forget your password?{' '}
            <a href='#' className='reset-password'>
              Reset your Password
            </a>
          </BaseText2>
        </Stack>
      </form>
    </Box>
  );
}
