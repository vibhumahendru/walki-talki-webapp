'use client';

import { createClient } from '@supabase/supabase-js';

// In local development, Next.js automatically loads .env.local which takes precedence
// In production, normal environment variables are used
// Note: NEXT_PUBLIC_ prefix is required for client-side access in Next.js
const isDevelopment = process.env.NODE_ENV === 'development';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  const envHint = isDevelopment
    ? 'Missing Supabase environment variables. Make sure .env.local contains NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
    : 'Missing Supabase environment variables';
  throw new Error(envHint);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
