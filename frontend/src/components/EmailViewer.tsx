'use client';

import { useEmail } from '@/hooks/useEmails';
import {
  Box,
  Typography,
  CircularProgress,
  Avatar,
  Stack,
  Chip,
  Divider,
  Card,
  CardContent,
} from '@mui/material';
import { useSearchParams } from 'next/navigation';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function EmailViewer() {
  const search = useSearchParams();
  const id = Number(search.get('id') || 0);
  const { data, isLoading, isError } = useEmail(id || undefined);

  if (!id) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Stack alignItems='center' spacing={3}>
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '3rem',
              boxShadow: '0 10px 30px 0 rgba(102, 126, 234, 0.3)',
            }}
          >
            📧
          </Box>
          <Typography variant='h5' color='text.primary' textAlign='center' sx={{ fontWeight: 600 }}>
            Select an email from the list
          </Typography>
          <Typography variant='body1' color='text.secondary' textAlign='center'>
            Choose an email to view its content and details
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Stack alignItems='center' spacing={3}>
          <CircularProgress size={50} thickness={4} />
          <Typography color='text.secondary'>Loading email...</Typography>
        </Stack>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Stack alignItems='center' spacing={3}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
            }}
          >
            ⚠️
          </Box>
          <Typography color='error' textAlign='center'>
            Error loading email
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (!data) {
    return (
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 4,
        }}
      >
        <Typography color='text.secondary'>Email not found</Typography>
      </Box>
    );
  }

  const getInitials = (email: string) => {
    return email.split('@')[0].substring(0, 2).toUpperCase();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <Box sx={{ height: '100%', overflow: 'auto', p: 3 }}>
      <Stack spacing={3}>
        {/* Header Card */}
        <Card
          sx={{
            background:
              'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(240, 147, 251, 0.05) 100%)',
            border: '1px solid rgba(102, 126, 234, 0.1)',
          }}
        >
          <CardContent sx={{ pb: '16px !important' }}>
            <Stack direction='row' alignItems='flex-start' spacing={2}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                {getInitials(data.recipient)}
              </Avatar>

              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  variant='h5'
                  sx={{
                    fontWeight: 700,
                    color: 'text.primary',
                    mb: 1,
                    wordBreak: 'break-word',
                  }}
                >
                  {data.subject || '(no subject)'}
                </Typography>

                <Stack direction='row' alignItems='center' spacing={2} mb={2}>
                  <Stack direction='row' alignItems='center' spacing={0.5}>
                    <PersonIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant='body2' color='text.secondary'>
                      To: {data.recipient}
                    </Typography>
                  </Stack>

                  <Stack direction='row' alignItems='center' spacing={0.5}>
                    <AccessTimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant='body2' color='text.secondary'>
                      {formatDate(data.created_at)}
                    </Typography>
                  </Stack>
                </Stack>

                <Stack direction='row' spacing={1} flexWrap='wrap'>
                  <Chip
                    icon={<EmailIcon />}
                    label={data.status === 'saved' ? 'Sent' : 'Draft'}
                    size='small'
                    sx={{
                      background:
                        data.status === 'saved'
                          ? 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)'
                          : 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: 'white',
                      '& .MuiChip-icon': {
                        color: 'white',
                      },
                    }}
                  />

                  {data.cc && (
                    <Chip
                      label={`CC: ${data.cc}`}
                      size='small'
                      variant='outlined'
                      sx={{ borderColor: 'primary.main', color: 'primary.main' }}
                    />
                  )}

                  {data.bcc && (
                    <Chip
                      label={`BCC: ${data.bcc}`}
                      size='small'
                      variant='outlined'
                      sx={{ borderColor: 'secondary.main', color: 'secondary.main' }}
                    />
                  )}
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Divider sx={{ opacity: 0.3 }} />

        <Card>
          <CardContent>
            <Typography
              variant='body1'
              sx={{
                whiteSpace: 'pre-wrap',
                lineHeight: 1.7,
                color: 'text.primary',
                fontSize: '1rem',
                fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
              }}
            >
              {data.body || (
                <Box
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    color: 'text.secondary',
                    fontStyle: 'italic',
                  }}
                >
                  No content available
                </Box>
              )}
            </Typography>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
