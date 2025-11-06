import * as React from 'react';
import type { Metadata } from 'next';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DownloadIcon } from '@phosphor-icons/react/dist/ssr/Download';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { UploadIcon } from '@phosphor-icons/react/dist/ssr/Upload';
import dayjs from 'dayjs';

import { config } from '@/config';
import { CustomersFilters } from '@/components/dashboard/customer/customers-filters';
import { CustomersTable } from '@/components/dashboard/customer/customers-table';
import type { TalkSession } from '@/components/dashboard/customer/customers-table';

export const metadata = { title: `My Talks | Dashboard | ${config.site.name}` } satisfies Metadata;

const talks = [
  {
    id: 'TALK-010',
    participant: 'Maya R.',
    avatar: '/assets/avatar-10.png',
    summary: 'Reframed nerves about tomorrow’s presentation; rehearsed opening lines and mapped a walk cue.',
    walkDuration: '28 min',
    talkDuration: '16 min',
    sentiment: 'positive',
    occurredAt: dayjs().subtract(45, 'minutes').toDate(),
  },
  {
    id: 'TALK-009',
    participant: 'James L.',
    avatar: '/assets/avatar-9.png',
    summary: 'Processed tension from a skipped gym session; scheduled a 10-minute walk reminder for the afternoon.',
    walkDuration: '22 min',
    talkDuration: '14 min',
    sentiment: 'neutral',
    occurredAt: dayjs().subtract(2, 'hours').toDate(),
  },
  {
    id: 'TALK-008',
    participant: 'Lia K.',
    avatar: '/assets/avatar-8.png',
    summary: 'Captured lingering frustration with a teammate and drafted a follow-up script for tomorrow.',
    walkDuration: '35 min',
    talkDuration: '18 min',
    sentiment: 'concern',
    occurredAt: dayjs().subtract(5, 'hours').toDate(),
  },
  {
    id: 'TALK-007',
    participant: 'Devin T.',
    avatar: '/assets/avatar-7.png',
    summary: 'Biweekly orientation check-in—reviewed three goal pillars and reset next sprint priorities.',
    walkDuration: '18 min',
    talkDuration: '24 min',
    sentiment: 'positive',
    occurredAt: dayjs().subtract(8, 'hours').toDate(),
  },
  {
    id: 'TALK-006',
    participant: 'Sara K.',
    avatar: '/assets/avatar-6.png',
    summary: 'Evening wind-down; catalogued three gratitude moments and set up a bedtime stretch reminder.',
    walkDuration: '12 min',
    talkDuration: '9 min',
    sentiment: 'positive',
    occurredAt: dayjs().subtract(11, 'hours').toDate(),
  },
  {
    id: 'TALK-005',
    participant: 'Priya S.',
    avatar: '/assets/avatar-5.png',
    summary: 'Walked through promotion anxiety; recorded a pep talk to replay before Friday stand-up.',
    walkDuration: '26 min',
    talkDuration: '15 min',
    sentiment: 'neutral',
    occurredAt: dayjs().subtract(18, 'hours').toDate(),
  },

  {
    id: 'TALK-004',
    participant: 'Monica R.',
    avatar: '/assets/avatar-4.png',
    summary: 'Explored distance from mom; queued a Sunday reach-out prompt and labeled emotion trend as “wistful.”',
    walkDuration: '31 min',
    talkDuration: '17 min',
    sentiment: 'concern',
    occurredAt: dayjs().subtract(1, 'day').toDate(),
  },
  {
    id: 'TALK-003',
    participant: 'Andre P.',
    avatar: '/assets/avatar-3.png',
    summary: 'Morning planning session; stacked three priority tasks and blocked focus time after reviewing calendar.',
    walkDuration: '20 min',
    talkDuration: '12 min',
    sentiment: 'positive',
    occurredAt: dayjs().subtract(2, 'days').toDate(),
  },
  {
    id: 'TALK-002',
    participant: 'Leo C.',
    avatar: '/assets/avatar-2.png',
    summary: 'Decision fatigue debrief; agent suggested delegating reporting and set reminders for follow-up.',
    walkDuration: '25 min',
    talkDuration: '14 min',
    sentiment: 'neutral',
    occurredAt: dayjs().subtract(3, 'days').toDate(),
  },
  {
    id: 'TALK-001',
    participant: 'Katie D.',
    avatar: '/assets/avatar-1.png',
    summary: 'Sunday recap; logged wins, noted energy dips, and set intentions for upcoming travel week.',
    walkDuration: '30 min',
    talkDuration: '20 min',
    sentiment: 'positive',
    occurredAt: dayjs().subtract(4, 'days').toDate(),
  },
] satisfies TalkSession[];

export default function Page(): React.JSX.Element {
  const page = 0;
  const rowsPerPage = 5;

  const paginatedTalks = applyPagination(talks, page, rowsPerPage);

  return (
    <Stack spacing={3}>
      <Stack direction="row" spacing={3}>
        <Stack spacing={1} sx={{ flex: '1 1 auto' }}>
          <Typography variant="h4">My Talks</Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Button color="inherit" startIcon={<UploadIcon fontSize="var(--icon-fontSize-md)" />}>
              Upload audio
            </Button>
            <Button color="inherit" startIcon={<DownloadIcon fontSize="var(--icon-fontSize-md)" />}>
              Export transcript
            </Button>
          </Stack>
        </Stack>
        <div>
          <Button startIcon={<PlusIcon fontSize="var(--icon-fontSize-md)" />} variant="contained">
            Log a walk
          </Button>
        </div>
      </Stack>
      <CustomersFilters />
      <CustomersTable
        count={paginatedTalks.length}
        page={page}
        rows={paginatedTalks}
        rowsPerPage={rowsPerPage}
      />
    </Stack>
  );
}

function applyPagination(rows: TalkSession[], page: number, rowsPerPage: number): TalkSession[] {
  return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}
