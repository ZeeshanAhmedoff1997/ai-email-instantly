'use client';

import SendIcon from '@mui/icons-material/Send';
import { Button, CircularProgress, DialogActions } from '@mui/material';

interface ComposeActionsProps {
  onCancel: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  isLoading: boolean;
  disabled?: boolean;
}

export default function ComposeActions({
  onCancel,
  onSubmit,
  isSubmitting,
  isLoading,
  disabled = false,
}: ComposeActionsProps) {
  const isProcessing = isSubmitting || isLoading;

  return (
    <DialogActions
      sx={{
        p: 3,
        background: 'rgba(0, 0, 0, 0.02)',
        borderTop: '1px solid rgba(0, 0, 0, 0.05)',
      }}
    >
      <Button
        onClick={onCancel}
        variant='outlined'
        disabled={isProcessing}
        sx={{
          fontWeight: 500,
          borderColor: 'rgba(156, 163, 175, 0.5)',
          color: 'text.secondary',
          borderRadius: 2,
          '&:hover': {
            borderColor: 'rgba(107, 114, 128, 0.7)',
            background: 'rgba(0, 0, 0, 0.04)',
            transform: 'translateY(-1px)',
          },
          '&:disabled': {
            opacity: 0.6,
          },
        }}
      >
        Cancel
      </Button>
      <Button
        variant='contained'
        onClick={onSubmit}
        disabled={disabled || isProcessing}
        startIcon={isProcessing ? <CircularProgress size={20} color='inherit' /> : <SendIcon />}
        aria-label='send email'
        sx={{
          fontWeight: 600,
          fontSize: '0.95rem',
          color: '#ffffff',
          background: 'linear-gradient(135deg, #059669 0%, #0d9488 50%, #0891b2 100%)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 4px 20px 0 rgba(5, 150, 105, 0.3)',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
          px: 4,
          '&:hover': {
            background: 'linear-gradient(135deg, #047857 0%, #0f766e 50%, #0e7490 100%)',
            boxShadow: '0 6px 25px 0 rgba(5, 150, 105, 0.4)',
            transform: 'translateY(-1px)',
          },
          '&:disabled': {
            background: 'rgba(156, 163, 175, 0.6)',
            color: 'rgba(255, 255, 255, 0.7)',
            boxShadow: 'none',
            textShadow: 'none',
          },
        }}
      >
        {isProcessing ? 'Sending...' : 'Send Email'}
      </Button>
    </DialogActions>
  );
}
