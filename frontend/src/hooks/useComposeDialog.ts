'use client';

import { useEffect, useMemo } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { emailFormSchema, type EmailFormValues } from '@/schemas/emailForm';

import { useCreateEmail } from './useEmails';

interface UseComposeDialogProps {
  onClose: () => void;
}

export const useComposeDialog = ({ onClose }: UseComposeDialogProps) => {
  const defaultValues = useMemo<EmailFormValues>(
    () => ({
      recipient: '',
      cc: '',
      bcc: '',
      subject: '',
      body: '',
    }),
    []
  );

  const form = useForm<EmailFormValues>({
    resolver: zodResolver(emailFormSchema),
    defaultValues,
    mode: 'onBlur',
  });

  const { reset, setValue, handleSubmit } = form;
  const create = useCreateEmail();

  const handleClose = () => {
    reset(defaultValues);
    onClose();
  };

  const handleAIGenerate = (result: { subject?: string; body?: string }) => {
    if (result.subject) {
      setValue('subject', result.subject, { shouldDirty: true });
    }
    if (result.body) {
      setValue('body', result.body, { shouldDirty: true });
    }
  };

  const onSubmit = async (values: EmailFormValues) => {
    const payload = {
      recipient: values.recipient.trim(),
      cc: values.cc?.trim() || undefined,
      bcc: values.bcc?.trim() || undefined,
      subject: values.subject?.trim() || undefined,
      body: values.body?.trim() || undefined,
      status: 'saved' as const,
    };

    await create.mutateAsync(payload);
    handleClose();
  };

  const handleFormSubmit = handleSubmit(onSubmit);

  // Reset form when component unmounts
  useEffect(() => () => reset(defaultValues), [reset, defaultValues]);

  return {
    form,
    create,
    handleClose,
    handleAIGenerate,
    handleSubmit: handleFormSubmit,
  };
};
