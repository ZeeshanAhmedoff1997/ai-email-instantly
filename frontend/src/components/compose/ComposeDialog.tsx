'use client';

import { Dialog, DialogContent, Divider, Stack } from '@mui/material';

import { useComposeDialog } from '@/hooks/useComposeDialog';

import AIAssistant from './AIAssistant';
import ComposeActions from './ComposeActions';
import ComposeHeader from './ComposeHeader';
import ComposeTransition from './ComposeTransition';
import EmailForm from './EmailForm';

interface ComposeDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function ComposeDialog({ open, onClose }: ComposeDialogProps) {
  const { form, create, handleClose, handleAIGenerate, handleSubmit } = useComposeDialog({
    onClose,
  });

  const {
    control,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth='md'
      TransitionComponent={ComposeTransition}
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: 2,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 20px 60px 0 rgba(0, 0, 0, 0.12)',
        },
      }}
    >
      <ComposeHeader onClose={handleClose} />

      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          <AIAssistant onGenerate={handleAIGenerate} />

          <Divider sx={{ opacity: 0.3 }} />

          <EmailForm control={control} errors={errors} />
        </Stack>
      </DialogContent>

      <ComposeActions
        onCancel={handleClose}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        isLoading={create.isPending}
      />
    </Dialog>
  );
}
