'use client';

import CloseIcon from '@mui/icons-material/Close';
import { Box, IconButton, Typography } from '@mui/material';

interface ComposeHeaderProps {
  onClose: () => void;
}

export default function ComposeHeader({ onClose }: ComposeHeaderProps) {
  return (
    <Box
      sx={{
        p: 3,
        background:
          'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(240, 147, 251, 0.05) 100%)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '1.5rem',
          }}
        >
          ✉️
        </Box>
        <Box>
          <Typography
            variant='h5'
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Compose Email
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            Create a new email with AI assistance
          </Typography>
        </Box>
      </Box>

      <IconButton
        onClick={onClose}
        aria-label='Close dialog'
        sx={{
          background: 'rgba(0, 0, 0, 0.04)',
          '&:hover': {
            background: 'rgba(0, 0, 0, 0.08)',
          },
        }}
      >
        <CloseIcon />
      </IconButton>
    </Box>
  );
}
