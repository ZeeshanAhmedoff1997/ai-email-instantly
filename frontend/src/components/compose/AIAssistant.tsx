'use client';

import { useState } from 'react';

import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';

import { useGenerateEmail } from '@/hooks/useGenerateEmail';

interface AIAssistantProps {
  onGenerate: (result: { subject?: string; body?: string }) => void;
}

export default function AIAssistant({ onGenerate }: AIAssistantProps) {
  const [prompt, setPrompt] = useState('');
  const ai = useGenerateEmail();

  const handleGenerate = async () => {
    const trimmed = prompt.trim();
    if (!trimmed) {
      return;
    }

    try {
      const result = await ai.mutateAsync(trimmed);
      if (result) {
        onGenerate(result);
        setPrompt(''); // Clear prompt after successful generation
      }
    } catch {
      // Error is handled by the mutation's error state
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && event.ctrlKey) {
      event.preventDefault();
      handleGenerate();
    }
  };

  return (
    <Card
      sx={{
        borderRadius: 2,
        background:
          'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(124, 58, 237, 0.08) 50%, rgba(236, 72, 153, 0.08) 100%)',
        border: '1px solid rgba(79, 70, 229, 0.15)',
        boxShadow: '0 2px 12px 0 rgba(79, 70, 229, 0.1)',
      }}
    >
      <CardContent>
        <Stack direction='row' alignItems='center' spacing={2} mb={2}>
          <SmartToyIcon sx={{ color: 'primary.main' }} />
          <Typography variant='h6' sx={{ fontWeight: 600 }}>
            AI Email Assistant
          </Typography>
          <Chip
            label='Powered by AI'
            size='small'
            sx={{
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)',
              color: 'white',
              fontWeight: 600,
              fontSize: '0.75rem',
              height: 24,
              borderRadius: 1.5,
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
            }}
          />
        </Stack>

        <Stack direction='row' spacing={1} alignItems='flex-end'>
          <TextField
            label='Describe your email'
            placeholder='e.g. "Follow up about Tuesday demo" or "Thank you for the meeting"'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyPress}
            fullWidth
            variant='outlined'
            helperText='Press Ctrl+Enter to generate'
            sx={{
              '& .MuiOutlinedInput-root': {
                background: 'rgba(255, 255, 255, 0.9)',
              },
            }}
          />
          <Tooltip title='Generate email content with AI'>
            <span>
              <Button
                variant='contained'
                onClick={handleGenerate}
                disabled={ai.isPending || !prompt.trim()}
                startIcon={
                  ai.isPending ? (
                    <CircularProgress size={20} color='inherit' />
                  ) : (
                    <AutoAwesomeIcon />
                  )
                }
                sx={{
                  height: 56,
                  px: 4,
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: '#ffffff',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 4px 20px 0 rgba(79, 70, 229, 0.3)',
                  textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4338ca 0%, #6d28d9 50%, #db2777 100%)',
                    boxShadow: '0 6px 25px 0 rgba(79, 70, 229, 0.4)',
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
                {ai.isPending ? 'Generating...' : 'Generate'}
              </Button>
            </span>
          </Tooltip>
        </Stack>

        {ai.isError && (
          <Alert
            severity='error'
            sx={{
              mt: 2,
              borderRadius: 1.5,
              border: '1px solid rgba(239, 68, 68, 0.2)',
            }}
          >
            Failed to generate email. Please try again.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
