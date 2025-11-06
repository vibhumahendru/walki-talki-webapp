import * as React from 'react';
import type { Metadata } from 'next';
import Grid from '@mui/material/Grid';
import dayjs from 'dayjs';

import { config } from '@/config';
import { Budget } from '@/components/dashboard/overview/budget';
import { LatestOrders } from '@/components/dashboard/overview/latest-orders';
import { LatestProducts } from '@/components/dashboard/overview/latest-products';
import { Sales } from '@/components/dashboard/overview/sales';
import { TasksProgress } from '@/components/dashboard/overview/tasks-progress';
import { TotalCustomers } from '@/components/dashboard/overview/total-customers';
import { TotalProfit } from '@/components/dashboard/overview/total-profit';
import { Traffic } from '@/components/dashboard/overview/traffic';

export const metadata = { title: `Overview | Dashboard | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  return (
    <Grid container spacing={3}>
      <Grid
        size={{
          lg: 3,
          sm: 6,
          xs: 12,
        }}
      >
        <Budget diff={18} trend="up" sx={{ height: '100%' }} value="3h 42m" />
      </Grid>
      <Grid
        size={{
          lg: 3,
          sm: 6,
          xs: 12,
        }}
      >
        <TotalCustomers diff={6} trend="up" sx={{ height: '100%' }} value="4 calls" />
      </Grid>
      <Grid
        size={{
          lg: 3,
          sm: 6,
          xs: 12,
        }}
      >
        <TasksProgress sx={{ height: '100%' }} value={82} />
      </Grid>
      <Grid
        size={{
          lg: 3,
          sm: 6,
          xs: 12,
        }}
      >
        <TotalProfit sx={{ height: '100%' }} value="12 days" />
      </Grid>
      <Grid
        size={{
          lg: 8,
          xs: 12,
        }}
      >
        <Sales
          chartSeries={[
            { name: 'Voice minutes', data: [42, 48, 36, 51, 47, 32, 28] },
            { name: 'Steps (hundreds)', data: [28, 30, 24, 34, 31, 22, 18] },
          ]}
          sx={{ height: '100%' }}
        />
      </Grid>
      <Grid
        size={{
          lg: 4,
          md: 6,
          xs: 12,
        }}
      >
        <Traffic chartSeries={[44, 32, 24]} labels={['Emotions', 'Work', 'Relationships']} sx={{ height: '100%' }} />
      </Grid>
      <Grid
        size={{
          lg: 4,
          md: 6,
          xs: 12,
        }}
      >
        <LatestProducts
          insights={[
            {
              id: 'INS-005',
              title: 'Managed post-meeting frustration',
              summary: 'Followed up on manager vent with clarifying questions and a scripted next step.',
              avatar: '/assets/avatar-5.png',
              updatedAt: dayjs().subtract(35, 'minutes').toDate(),
            },
            {
              id: 'INS-004',
              title: 'Theme emerging: decision fatigue',
              summary: 'Three recent calls flagged “micro-decisions” as a key stressor.',
              avatar: '/assets/avatar-3.png',
              updatedAt: dayjs().subtract(2, 'hour').toDate(),
            },
            {
              id: 'INS-003',
              title: 'Walk & breathe reset landed well',
              summary: '10-minute breathwork cue eased tension from 7 to 3.',
              avatar: '/assets/avatar-8.png',
              updatedAt: dayjs().subtract(4, 'hour').toDate(),
            },
            {
              id: 'INS-002',
              title: 'Calendar collision avoided',
              summary: 'Morning plan shifted deep work block after reviewing tomorrow’s calls.',
              avatar: '/assets/avatar-2.png',
              updatedAt: dayjs().subtract(7, 'hour').toDate(),
            },
            {
              id: 'INS-001',
              title: 'Micro-win: evening wind-down',
              summary: 'Three-night gratitude walk streak locked in.',
              avatar: '/assets/avatar-6.png',
              updatedAt: dayjs().subtract(11, 'hour').toDate(),
            },
          ]}
          sx={{ height: '100%' }}
        />
      </Grid>
      <Grid
        size={{
          lg: 8,
          md: 12,
          xs: 12,
        }}
      >
        <LatestOrders
          followUps={[
            {
              id: 'FU-006',
              person: { name: 'Priya S.' },
              topic: 'Promotion anxiety',
              nextStep: 'Send confidence reminder voice note before Friday stand-up',
              status: 'scheduled',
              createdAt: dayjs().add(1, 'day').toDate(),
            },
            {
              id: 'FU-005',
              person: { name: 'James L.' },
              topic: 'Post-walk check-in',
              nextStep: 'Confirm if lunchtime breathwork cue reduced afternoon slump',
              status: 'awaiting',
              createdAt: dayjs().toDate(),
            },
            {
              id: 'FU-004',
              person: { name: 'Monica R.' },
              topic: 'Reconnect with mom',
              nextStep: 'Nudge sent to schedule a Sunday call',
              status: 'sent',
              createdAt: dayjs().subtract(1, 'day').toDate(),
            },
            {
              id: 'FU-003',
              person: { name: 'Devon T.' },
              topic: 'Goal alignment review',
              nextStep: 'Biweekly orientation scheduled for Monday 8am',
              status: 'scheduled',
              createdAt: dayjs().add(3, 'day').toDate(),
            },
            {
              id: 'FU-002',
              person: { name: 'Sara K.' },
              topic: 'Evening wind-down',
              nextStep: 'Remind to cue 5-minute stretch once calendar shows last meeting',
              status: 'awaiting',
              createdAt: dayjs().toDate(),
            },
            {
              id: 'FU-001',
              person: { name: 'Leo C.' },
              topic: 'Decision fatigue follow-up',
              nextStep: 'Ask which tasks were delegated after yesterday’s call',
              status: 'sent',
              createdAt: dayjs().subtract(2, 'day').toDate(),
            },
          ]}
          sx={{ height: '100%' }}
        />
      </Grid>
    </Grid>
  );
}
