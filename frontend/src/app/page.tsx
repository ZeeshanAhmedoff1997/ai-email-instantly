import { Box, Typography } from '@mui/material';

import ComposeFab from '@/components/ComposeFab';
import EmailList from '@/components/EmailList';
import EmailViewer from '@/components/EmailViewer';

export default function HomePage() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '400px 1fr',
        height: '100dvh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 75%, #f5576c 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        '@keyframes gradientShift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        p: 2,
        gap: 2,
      }}
    >
      {/* Left Sidebar - Email List */}
      <Box
        sx={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: 3,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Header */}
        <Box sx={{ p: 3, borderBottom: '1px solid rgba(0, 0, 0, 0.05)' }}>
          <Typography
            variant='h4'
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 700,
              fontSize: '1.5rem',
              mb: 1,
            }}
          >
            Instantly AI
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            AI-Powered Email Assistant
          </Typography>
        </Box>

        {/* Email List */}
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <EmailList />
        </Box>
      </Box>

      {/* Right Content - Email Viewer */}
      <Box
        sx={{
          position: 'relative',
          height: '100%',
          overflow: 'hidden',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: 3,
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)',
        }}
      >
        <EmailViewer />
        <ComposeFab />
      </Box>
    </Box>
  );
}
