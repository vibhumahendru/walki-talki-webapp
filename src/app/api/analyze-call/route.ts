import { NextResponse } from 'next/server';

const ANALYZE_FUNCTION_URL = 'https://iwwrbighswlvpwrmdnwu.supabase.co/functions/v1/analyze-call';

export async function POST(request: Request): Promise<Response> {
  const { transcription } = await request.json().catch(() => ({ transcription: undefined }));

  if (typeof transcription !== 'string' || transcription.trim().length === 0) {
    return NextResponse.json({ error: 'Transcription text is required.' }, { status: 400 });
  }

  const apiKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'Missing Supabase credentials on the server.' }, { status: 500 });
  }

  try {
    const response = await fetch(ANALYZE_FUNCTION_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        apikey: apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ transcription }),
    });

    const raw = await response.text();

    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      data = raw;
    }

    if (!response.ok) {
      const message = typeof data === 'string' ? data : (data as { error?: string })?.error;
      return NextResponse.json({ error: message ?? 'Unable to analyze call.' }, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error while analyzing call.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

