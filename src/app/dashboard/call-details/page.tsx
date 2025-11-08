import * as React from 'react';

import { config } from '@/config';
import { CallDetailsView } from '@/components/dashboard/call-details/call-details-view';

export const metadata = { title: `Call Details | Dashboard | ${config.site.name}` };

export default function Page(): React.JSX.Element {
  return <CallDetailsView />;
}

