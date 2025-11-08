'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import { useRouter } from 'next/navigation';

import { useCallAnalysis } from '@/contexts/call-analysis-context';
import { paths } from '@/paths';

interface AnalyzeCallResponse {
  call_summary: string;
  call_sentiment: string;
  people_mentioned: { name: string; summary: string }[];
  next_steps: string[];
  reflection: string;
  encouragement: string[];
}

export function StartTalkingView(): React.JSX.Element {
  const [transcript, setTranscript] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();
  const { setLatestAnalysis } = useCallAnalysis();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!transcript.trim()) {
      setError('Please add some transcript text before analyzing.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setLatestAnalysis(null);

    try {
      const response = await fetch('/api/analyze-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transcription: transcript }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || 'Unable to analyze call.');
      }

      const payload: AnalyzeCallResponse = await response.json();
      setLatestAnalysis(payload);
      setTranscript('');
      router.push(paths.dashboard.callDetails);
    } catch (error_) {
      const message = error_ instanceof Error ? error_.message : 'Something went wrong while analyzing the call.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box component="main" sx={{ flex: 1 }}>
      <Stack
        component="form"
        onSubmit={handleSubmit}
        spacing={3}
        sx={{
          maxWidth: 640,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 4 },
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <IconButton aria-label="Back" component={Link} href={paths.dashboard.home}>
            <ArrowLeftIcon />
          </IconButton>
          <Typography variant="h4">Add transcript</Typography>
        </Stack>

        <Card>
          <CardContent>
            <Stack spacing={2}>
              <Typography color="text.secondary" variant="body2">
                Paste your rough notes or voice transcription below. We&apos;ll analyze it and organize the insights for
                you.
              </Typography>
              <TextField
                value={transcript}
                onChange={(event): void => setTranscript(event.target.value)}
                fullWidth
                multiline
                minRows={8}
                placeholder="Start typing or paste a transcription..."
              />
            </Stack>
          </CardContent>
        </Card>

        <Button
          disabled={isLoading}
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : undefined}
          size="large"
          type="submit"
          variant="contained"
          sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' } }}
        >
          {isLoading ? 'Analyzing…' : 'Analyze call'}
        </Button>

        {error ? <Alert severity="error">{error}</Alert> : null}
      </Stack>
    </Box>
  );
}

