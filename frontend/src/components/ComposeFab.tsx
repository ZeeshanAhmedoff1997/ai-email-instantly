'use client';

import { useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import { Fab } from '@mui/material';

import ComposeDialog from './ComposeDialog';

export default function ComposeFab() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Fab
        color='primary'
        sx={{ position: 'absolute', bottom: 24, right: 24 }}
        onClick={() => setOpen(true)}
        aria-label='compose'
      >
        <AddIcon />
      </Fab>
      <ComposeDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
