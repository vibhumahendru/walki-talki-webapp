import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardHeader from '@mui/material/CardHeader';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import type { SxProps } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import dayjs from 'dayjs';

const statusMap = {
  scheduled: { label: 'Scheduled', color: 'info' },
  sent: { label: 'Sent', color: 'success' },
  awaiting: { label: 'Awaiting reply', color: 'warning' },
} as const;

export interface FollowUp {
  id: string;
  person: { name: string };
  topic: string;
  nextStep: string;
  status: 'scheduled' | 'sent' | 'awaiting';
  createdAt: Date;
}

export interface LatestOrdersProps {
  followUps?: FollowUp[];
  sx?: SxProps;
}

export function LatestOrders({ followUps = [], sx }: LatestOrdersProps): React.JSX.Element {
  return (
    <Card sx={sx}>
      <CardHeader title="Upcoming follow-ups" />
      <Divider />
      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell>Touchpoint</TableCell>
              <TableCell>Person</TableCell>
              <TableCell>Topic</TableCell>
              <TableCell>Next step</TableCell>
              <TableCell sortDirection="desc">Scheduled</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {followUps.map((followUp) => {
              const { label, color } = statusMap[followUp.status] ?? { label: 'Unknown', color: 'default' };

              return (
                <TableRow hover key={followUp.id}>
                  <TableCell>{followUp.id}</TableCell>
                  <TableCell>{followUp.person.name}</TableCell>
                  <TableCell>{followUp.topic}</TableCell>
                  <TableCell>{followUp.nextStep}</TableCell>
                  <TableCell>{dayjs(followUp.createdAt).format('MMM D, YYYY')}</TableCell>
                  <TableCell>
                    <Chip color={color} label={label} size="small" />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
      <Divider />
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Button
          color="inherit"
          endIcon={<ArrowRightIcon fontSize="var(--icon-fontSize-md)" />}
          size="small"
          variant="text"
        >
          View follow-ups
        </Button>
      </CardActions>
    </Card>
  );
}
