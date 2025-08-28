'use client';

import { forwardRef } from 'react';

import { Slide } from '@mui/material';
import type { SlideProps } from '@mui/material/Slide';

const ComposeTransition = forwardRef<
  unknown,
  SlideProps & {
    children: React.ReactElement<any, any>;
  }
>((props, ref) => <Slide direction='up' ref={ref} {...props} />);

ComposeTransition.displayName = 'ComposeTransition';

export default ComposeTransition;
