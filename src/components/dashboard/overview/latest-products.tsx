import React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import type { SxProps } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr/ArrowRight';
import { DotsThreeVerticalIcon } from '@phosphor-icons/react/dist/ssr/DotsThreeVertical';
import dayjs from 'dayjs';

export interface Insight {
  id: string;
  avatar?: string;
  title: string;
  summary: string;
  updatedAt: Date;
}

export interface LatestProductsProps {
  insights?: Insight[];
  sx?: SxProps;
}

export function LatestProducts({ insights = [], sx }: LatestProductsProps): React.JSX.Element {
  return (
    <Card sx={sx}>
      <CardHeader title="Recent insight highlights" />
      <Divider />
      <List>
        {insights.map((insight, index) => (
          <ListItem divider={index < insights.length - 1} key={insight.id}>
            <ListItemAvatar>
              <Avatar src={insight.avatar} sx={{ height: 48, width: 48 }} />
            </ListItemAvatar>
            <ListItemText
              primary={insight.title}
              primaryTypographyProps={{ variant: 'subtitle1' }}
              secondary={
                <React.Fragment>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: 2,
                      overflow: 'hidden',
                    }}
                  >
                    {insight.summary}
                  </Typography>
                  <Typography color="text.secondary" variant="caption">
                    Logged {dayjs(insight.updatedAt).format('MMM D, YYYY h:mm A')}
                  </Typography>
                </React.Fragment>
              }
            />
            <IconButton edge="end">
              <DotsThreeVerticalIcon weight="bold" />
            </IconButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Button
          color="inherit"
          endIcon={<ArrowRightIcon fontSize="var(--icon-fontSize-md)" />}
          size="small"
          variant="text"
        >
          Open insights
        </Button>
      </CardActions>
    </Card>
  );
}
