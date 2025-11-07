import { supabase } from '@/lib/supabase/client';

export interface RoomConnectionInfo {
  roomName: string;
  token: string;
  livekitUrl: string;
}

/**
 * Triggers the landing page call by calling the Supabase Edge Function.
 * This creates a new LiveKit room and returns the connection credentials.
 * 
 * Note: The Supabase client automatically handles authentication headers.
 * If your Edge Function requires JWT verification, make sure it's deployed
 * with --no-verify-jwt flag for public access, OR ensure users are authenticated.
 */
export async function triggerLandingPageCall(): Promise<RoomConnectionInfo> {
  try {
    // Let the Supabase client handle authentication automatically
    const { data, error } = await supabase.functions.invoke('trigger-landing-page-call', {
      body: {},
    });

    if (error) {
      console.error('Error calling Supabase function:', error);
      throw new Error(`Failed to create room: ${error.message}`);
    }

    if (!data || !data.roomName || !data.token) {
      throw new Error('Invalid response from server: missing room name or token');
    }

    const livekitUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL;
    
    if (!livekitUrl) {
      throw new Error('NEXT_PUBLIC_LIVEKIT_URL environment variable is not set');
    }

    return {
      roomName: data.roomName,
      token: data.token,
      livekitUrl,
    };
  } catch (error) {
    console.error('Error triggering landing page call:', error);
    throw error;
  }
}

