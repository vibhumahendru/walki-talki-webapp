'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import Link from 'next/link';

import { useCallAnalysis } from '@/contexts/call-analysis-context';
import { paths } from '@/paths';

const sentimentLabels: Record<string, { label: string; color: 'success' | 'warning' | 'error' | 'default'; emoji: string }> = {
  positive: { label: 'Positive', color: 'success', emoji: '😊' },
  neutral: { label: 'Neutral', color: 'warning', emoji: '😐' },
  concern: { label: 'Needs attention', color: 'error', emoji: '😟' },
};

export function CallDetailsView(): React.JSX.Element {
  const { latestAnalysis } = useCallAnalysis();

  if (!latestAnalysis) {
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
          <Alert severity="info">
            No call analysis found. Capture a new conversation to see a detailed summary.
          </Alert>
          <Button component={Link} href={paths.dashboard.startTalking} variant="contained">
            Log more thoughts
          </Button>
        </Stack>
      </Box>
    );
  }

  const sentimentMeta =
    sentimentLabels[latestAnalysis.call_sentiment] ?? {
      label: latestAnalysis.call_sentiment,
      color: 'default',
      emoji: '🙂',
    };

  const hasPeople = Array.isArray(latestAnalysis.people_mentioned) && latestAnalysis.people_mentioned.length > 0;
  const hasNextSteps = Array.isArray(latestAnalysis.next_steps) && latestAnalysis.next_steps.length > 0;
  const hasReflection = Boolean(latestAnalysis.reflection);
  const hasEncouragement = Array.isArray(latestAnalysis.encouragement) && latestAnalysis.encouragement.length > 0;

  return (
    <Box component="main" sx={{ flex: 1 }}>
      <Stack
        spacing={3}
        sx={{
          maxWidth: 720,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 4 },
        }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flex: '1 1 auto' }}>
            <IconButton aria-label="Back" component={Link} href={paths.dashboard.home}>
              <ArrowLeftIcon />
            </IconButton>
            <Typography component="h1" variant="h4">
              Call summary
            </Typography>
          </Stack>
          <Button component={Link} href={paths.dashboard.startTalking} variant="contained">
            Log more thoughts
          </Button>
        </Stack>

        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Typography color="text.secondary" variant="overline">
                  {sentimentMeta.emoji} Sentiment
                </Typography>
                <Chip color={sentimentMeta.color} label={sentimentMeta.label} size="small" />
              </Stack>
              <Typography variant="h6">{latestAnalysis.call_summary}</Typography>
            </Stack>
          </CardContent>
        </Card>

        {hasPeople ? (
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">👥 People mentioned</Typography>
                <Divider />
                <List disablePadding>
                  {latestAnalysis.people_mentioned?.map((person) => (
                    <ListItem
                      disableGutters
                      key={person.name}
                      sx={{
                        alignItems: 'flex-start',
                        py: 1,
                        '&:not(:last-of-type)': { borderBottom: '1px solid', borderColor: 'divider' },
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar>{person.name[0]?.toUpperCase()}</Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={person.name}
                        primaryTypographyProps={{ variant: 'subtitle1' }}
                        secondary={person.summary}
                        secondaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Stack>
            </CardContent>
          </Card>
        ) : null}

        {hasNextSteps ? (
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">✅ Next steps</Typography>
                <Divider />
                <Box component="ul" sx={{ pl: 2 }}>
                  {latestAnalysis.next_steps?.map((step) => (
                    <Typography component="li" key={step} sx={{ typography: 'body1', mb: 0.5 }}>
                      {step}
                    </Typography>
                  ))}
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ) : null}

        {hasReflection ? (
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">🪞 Reflection prompt</Typography>
                <Divider />
                <Typography variant="body1">{latestAnalysis.reflection}</Typography>
              </Stack>
            </CardContent>
          </Card>
        ) : null}

        {hasEncouragement ? (
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">💪 Encouragement</Typography>
                <Divider />
                <Box component="ul" sx={{ pl: 2 }}>
                  {latestAnalysis.encouragement?.map((message) => (
                    <Typography component="li" key={message} sx={{ typography: 'body1', mb: 0.5 }}>
                      {message}
                    </Typography>
                  ))}
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ) : null}

        <Button component={Link} href={paths.dashboard.startTalking} variant="outlined">
          Log more thoughts
        </Button>
      </Stack>
    </Box>
  );
}

