import * as React from 'react';

import { config } from '@/config';
import { StartTalkingView } from '@/components/dashboard/start-talking/start-talking-view';

export const metadata = { title: `Start Talking | Dashboard | ${config.site.name}` };

export default function Page(): React.JSX.Element {
  return <StartTalkingView />;
}

