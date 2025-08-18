'use client';

import PrimaryButton from '@/components/elements/buttons/Buttons';
import InputForm from '@/components/elements/forms/InputForm';
import { BaseText2 } from '@/components/elements/Texts';
import EyeSlashIcon from '@/components/icons/EyeSlashIcon';
import SmsIcon from '@/components/icons/SmsIcon';
import { login } from '@/services/auth.service';
import { Box, Stack } from '@mui/material';
import { Formik } from 'formik';
import React from 'react';
import * as yup from 'yup';

const schema = yup.object({
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export default function LoginForm() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = (values: any) => {
    console.log('Form submitted:', values);
    login(values.email, values.password)
      .then((response) => {
        console.log('Login successful:', response);
        // Handle successful login (e.g., redirect, show success message)
      })
      .catch((error) => {
        console.error('Login failed:', error);
        // Handle login failure (e.g., show error message)
      });
  };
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
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          handleSubmit,
          handleChange,
          /* and other goodies */
        }) => (
          <form className='login-form' onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <div className='login__logo'>EM16</div>
              <InputForm
                fullWidth
                label='E-mail'
                placeholder='anadearmas@gmail.com'
                SuffixIcon={SmsIcon}
                value={values.email}
                handleChange={handleChange}
                name='email'
              />
              <InputForm
                fullWidth
                label='Password'
                placeholder='Enter your password'
                SuffixIcon={EyeSlashIcon}
                value={values.password}
                inputProps={{ type: 'password' }}
                handleChange={handleChange}
                name='password'
              />

              <PrimaryButton type='submit' label='Log in' />

              <BaseText2>
                Did you forget your password?{' '}
                <a href='#' className='reset-password'>
                  Reset your Password
                </a>
              </BaseText2>
            </Stack>
          </form>
        )}
      </Formik>
    </Box>
  );
}
