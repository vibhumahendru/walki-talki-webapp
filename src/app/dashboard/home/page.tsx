import * as React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';

import { config } from '@/config';
import { paths } from '@/paths';

type CallSentiment = 'positive' | 'neutral' | 'concern';

interface MentionedPerson {
  name: string;
  summary: string;
  avatar?: string;
}

interface CallLog {
  id: string;
  callSummary: string;
  callSentiment: CallSentiment;
  peopleMentioned: MentionedPerson[];
  walkMinutes: number;
  talkMinutes: number;
  loggedAt: Date;
}

const sentimentMeta: Record<
  CallSentiment,
  { label: string; color: 'success' | 'warning' | 'error' }
> = {
  positive: { label: 'Positive', color: 'success' },
  neutral: { label: 'Neutral', color: 'warning' },
  concern: { label: 'Needs attention', color: 'error' },
};

const callLogs: CallLog[] = [
  {
    id: 'call-001',
    callSummary:
      "Mixed feelings about visibility at work while planning to be present for Maya's visit this weekend.",
    callSentiment: 'neutral',
    peopleMentioned: [
      { name: 'Priya', summary: 'Manager pushing for greater visibility.', avatar: '/assets/avatar-5.png' },
      { name: 'Jordan', summary: 'Teammate presenting to the VP.', avatar: '/assets/avatar-8.png' },
      { name: 'Maya', summary: 'Sister visiting this weekend.', avatar: '/assets/avatar-6.png' },
      { name: 'Sam', summary: 'Friend to text about rent split.', avatar: '/assets/avatar-2.png' },
    ],
    walkMinutes: 24,
    talkMinutes: 18,
    loggedAt: dayjs().subtract(2, 'hours').toDate(),
  },
  {
    id: 'call-002',
    callSummary: 'Processed nerves about pitching a roadmap and captured three follow-up tasks.',
    callSentiment: 'positive',
    peopleMentioned: [
      { name: 'Lena', summary: 'Design partner awaiting roadmap slides.', avatar: '/assets/avatar-3.png' },
      { name: 'Akash', summary: 'Co-founder giving feedback tomorrow.', avatar: '/assets/avatar-1.png' },
    ],
    walkMinutes: 32,
    talkMinutes: 21,
    loggedAt: dayjs().subtract(1, 'day').toDate(),
  },
  {
    id: 'call-003',
    callSummary: 'Talked through feeling stretched thin balancing onboarding a new hire and family time.',
    callSentiment: 'concern',
    peopleMentioned: [
      { name: 'Noah', summary: 'New hire needing extra support.', avatar: '/assets/avatar-9.png' },
      { name: 'Dev', summary: 'Partner reminding you to log off earlier.', avatar: '/assets/avatar-7.png' },
    ],
    walkMinutes: 18,
    talkMinutes: 16,
    loggedAt: dayjs().subtract(2, 'days').toDate(),
  },
  {
    id: 'call-004',
    callSummary: 'Celebrated momentum on the “feel lighter” goal after three consistent morning walks.',
    callSentiment: 'positive',
    peopleMentioned: [
      { name: 'Rita', summary: 'Accountability buddy cheering you on.', avatar: '/assets/avatar-4.png' },
    ],
    walkMinutes: 40,
    talkMinutes: 20,
    loggedAt: dayjs().subtract(3, 'days').toDate(),
  },
];

export const metadata = { title: `Home | Dashboard | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  const totalCalls = callLogs.length;
  const totalWalkMinutes = callLogs.reduce((acc, call) => acc + call.walkMinutes, 0);
  const totalTalkMinutes = callLogs.reduce((acc, call) => acc + call.talkMinutes, 0);

  return (
    <Box component="main" sx={{ flex: 1 }}>
      <Stack
        spacing={3}
        sx={{
          maxWidth: 640,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 4 },
        }}
      >
        <Typography variant="h4">Home</Typography>

        <Card>
          <CardContent>
            <Stack spacing={3}>
              <Stack spacing={1}>
                <Typography color="text.secondary" variant="overline">
                  This week
                </Typography>
                <Typography variant="h3">{totalCalls} calls</Typography>
                <Typography color="text.secondary" variant="body2">
                  Walked {formatMinutes(totalWalkMinutes)} · Talked {formatMinutes(totalTalkMinutes)}
                </Typography>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6">What&apos;s on your mind?</Typography>
              <Typography color="text.secondary" variant="body2">
                Capture a quick walk-and-talk to clear your head and track your progress.
              </Typography>
              <Button
                component={Link}
                href={paths.dashboard.startTalking}
                size="large"
                variant="contained"
                sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' } }}
              >
                Start talking
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Stack spacing={2}>
          <Typography variant="h6">Previous calls</Typography>
          <Stack spacing={2}>
            {callLogs.map((call) => {
              const { label, color } = sentimentMeta[call.callSentiment];

              return (
                <Card key={call.id}>
                  <CardContent>
                    <Stack spacing={2}>
                      <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                        <Chip color={color} label={label} size="small" />
                        <Typography color="text.secondary" variant="caption">
                          {dayjs(call.loggedAt).format('MMM D, YYYY h:mm A')}
                        </Typography>
                      </Stack>
                      <Typography variant="subtitle1">{call.callSummary}</Typography>
                      <Typography color="text.secondary" variant="body2">
                        Walked {call.walkMinutes} min · Talked {call.talkMinutes} min
                      </Typography>
                      <Divider />
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                        <Typography color="text.secondary" variant="overline">
                          People mentioned
                        </Typography>
                        <AvatarGroup
                          max={5}
                          sx={{
                            '& .MuiAvatar-root': {
                              height: 28,
                              width: 28,
                              fontSize: '0.7rem',
                            },
                          }}
                        >
                          {call.peopleMentioned.map((person) => (
                            <Avatar key={person.name} src={person.avatar} alt={person.name}>
                              {person.avatar ? undefined : getInitials(person.name)}
                            </Avatar>
                          ))}
                        </AvatarGroup>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

function formatMinutes(totalMinutes: number): string {
  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} h`;
  }

  return `${hours} h ${remainingMinutes} min`;
}

function getInitials(name: string): string {
  const words = name.trim().split(' ');
  if (words.length === 0) {
    return '';
  }
  if (words.length === 1) {
    return words[0][0]?.toUpperCase() ?? '';
  }
  return `${words[0][0] ?? ''}${words.at(-1)?.[0] ?? ''}`.toUpperCase();
}

