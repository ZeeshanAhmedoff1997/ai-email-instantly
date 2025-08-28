'use client';

import { useEmails } from '@/hooks/useEmails';
import {
  Box,
  CircularProgress,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Avatar,
  Chip,
  Stack,
} from '@mui/material';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Email } from '@/types/email';
import EmailIcon from '@mui/icons-material/Email';
import DraftsIcon from '@mui/icons-material/Drafts';

export default function EmailList() {
  const { data, isLoading, isError, error } = useEmails();
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const selectedId = Number(search.get('id') || 0);

  if (isLoading) {
    return (
      <Box sx={{ p: 4, display: 'grid', placeItems: 'center', height: '100%' }}>
        <Stack alignItems='center' spacing={2}>
          <CircularProgress size={40} thickness={4} />
          <Typography color='text.secondary'>Loading emails...</Typography>
        </Stack>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ p: 4, display: 'grid', placeItems: 'center', height: '100%' }}>
        <Stack alignItems='center' spacing={2}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.5rem',
            }}
          >
            ⚠️
          </Box>
          <Typography color='error' textAlign='center'>
            {error instanceof Error ? error.message : 'An error occurred'}
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Box sx={{ p: 4, display: 'grid', placeItems: 'center', height: '100%' }}>
        <Stack alignItems='center' spacing={2}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
            }}
          >
            📧
          </Box>
          <Typography color='text.secondary' textAlign='center'>
            No emails found
          </Typography>
          <Typography variant='body2' color='text.secondary' textAlign='center'>
            Start by composing a new email
          </Typography>
        </Stack>
      </Box>
    );
  }

  const getInitials = (email: string) => {
    return email.split('@')[0].substring(0, 2).toUpperCase();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return `${days} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <List sx={{ overflow: 'auto', height: '100%', p: 1 }}>
      {data.map((e: Email) => (
        <ListItemButton
          key={e.id}
          selected={e.id === selectedId}
          onClick={() => router.push(`${pathname}?id=${e.id}`)}
          sx={{
            borderRadius: 2,
            mb: 1,
            mx: 1,
            p: 2,
            background:
              e.id === selectedId
                ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(240, 147, 251, 0.15) 100%)'
                : 'transparent',
            border:
              e.id === selectedId ? '1px solid rgba(102, 126, 234, 0.3)' : '1px solid transparent',
            transition: 'all 0.2s ease',
            '&:hover': {
              background:
                e.id === selectedId
                  ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(240, 147, 251, 0.2) 100%)'
                  : 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(240, 147, 251, 0.08) 100%)',
              transform: 'translateX(2px)',
              boxShadow: '0 2px 12px 0 rgba(102, 126, 234, 0.12)',
            },
          }}
        >
          <Avatar
            sx={{
              width: 48,
              height: 48,
              mr: 2,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            {getInitials(e.recipient)}
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction='row' alignItems='center' justifyContent='space-between' mb={0.5}>
              <Typography
                variant='subtitle2'
                sx={{
                  fontWeight: 600,
                  color: 'text.primary',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: '60%',
                }}
              >
                {e.recipient.split('@')[0]}
              </Typography>
              <Typography variant='caption' color='text.secondary' sx={{ fontSize: '0.75rem' }}>
                {formatDate(e.created_at)}
              </Typography>
            </Stack>

            <Typography
              variant='body2'
              sx={{
                fontWeight: 500,
                color: 'text.primary',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                mb: 0.5,
              }}
            >
              {e.subject || '(no subject)'}
            </Typography>

            <Stack direction='row' alignItems='center' spacing={1}>
              <Chip
                icon={e.status === 'saved' ? <EmailIcon /> : <DraftsIcon />}
                label={e.status === 'saved' ? 'Sent' : 'Draft'}
                size='small'
                sx={{
                  height: 20,
                  fontSize: '0.65rem',
                  background:
                    e.status === 'saved'
                      ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)'
                      : 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  color: 'white',
                  '& .MuiChip-icon': {
                    color: 'white',
                    fontSize: '0.75rem',
                  },
                }}
              />
              <Typography
                variant='caption'
                color='text.secondary'
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontSize: '0.7rem',
                }}
              >
                {e.body ? e.body.substring(0, 50) + '...' : 'No content'}
              </Typography>
            </Stack>
          </Box>
        </ListItemButton>
      ))}
    </List>
  );
}
