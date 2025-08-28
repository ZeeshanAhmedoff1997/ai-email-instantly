'use client';

import { Stack, TextField } from '@mui/material';
import { Controller, type Control, type FieldErrors } from 'react-hook-form';

import { type EmailFormValues } from '@/schemas/emailForm';

interface EmailFormProps {
  control: Control<EmailFormValues, any>;
  errors: FieldErrors<EmailFormValues>;
}

const textFieldStyles = {
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.9)',
  },
};

const bodyTextFieldStyles = {
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.9)',
    '& textarea': {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      lineHeight: 1.6,
    },
  },
};

export default function EmailForm({ control, errors }: EmailFormProps) {
  return (
    <Stack spacing={3}>
      {/* Recipient Field */}
      <Controller
        name='recipient'
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label='To'
            placeholder='recipient@example.com'
            error={!!errors.recipient}
            helperText={errors.recipient?.message}
            required
            sx={textFieldStyles}
          />
        )}
      />

      {/* CC and BCC Fields */}
      <Stack direction='row' spacing={2}>
        <Controller
          name='cc'
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label='Cc'
              placeholder='cc@example.com'
              error={!!errors.cc}
              helperText={errors.cc?.message}
              fullWidth
              sx={textFieldStyles}
            />
          )}
        />
        <Controller
          name='bcc'
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label='Bcc'
              placeholder='bcc@example.com'
              error={!!errors.bcc}
              helperText={errors.bcc?.message}
              fullWidth
              sx={textFieldStyles}
            />
          )}
        />
      </Stack>

      {/* Subject Field */}
      <Controller
        name='subject'
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label='Subject'
            placeholder='Enter email subject'
            error={!!errors.subject}
            helperText={errors.subject?.message}
            sx={textFieldStyles}
          />
        )}
      />

      {/* Body Field */}
      <Controller
        name='body'
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label='Email Body'
            placeholder='Write your email content here...'
            multiline
            minRows={10}
            error={!!errors.body}
            helperText={errors.body?.message}
            sx={bodyTextFieldStyles}
          />
        )}
      />
    </Stack>
  );
}
