'use client';

import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import { BellIcon } from '@phosphor-icons/react/dist/ssr/Bell';
import { ListIcon } from '@phosphor-icons/react/dist/ssr/List';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr/MagnifyingGlass';
import { UsersIcon } from '@phosphor-icons/react/dist/ssr/Users';

import { usePopover } from '@/hooks/use-popover';
import { triggerLandingPageCall, RoomConnectionInfo } from '@/lib/livekit/livekit';

import { MobileNav } from './mobile-nav';
import { UserPopover } from './user-popover';
import { VoiceAgentModal } from './voice-agent-modal';
import { PhoneCallIcon } from '@phosphor-icons/react';

export function MainNav(): React.JSX.Element {
  const [openNav, setOpenNav] = React.useState<boolean>(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = React.useState<boolean>(false);
  const [connectionInfo, setConnectionInfo] = React.useState<RoomConnectionInfo | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const userPopover = usePopover<HTMLDivElement>();

  const handlePhoneCallClick = async (): Promise<void> => {
    if (isVoiceModalOpen) {
      setIsVoiceModalOpen(false);
      setConnectionInfo(null);
      return;
    }

    setIsLoading(true);
    try {
      const info = await triggerLandingPageCall();
      setConnectionInfo(info);
      setIsVoiceModalOpen(true);
    } catch (error) {
      console.error('Failed to start voice call:', error);
      // You might want to show a toast/alert here
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseVoiceModal = (): void => {
    setIsVoiceModalOpen(false);
    setConnectionInfo(null);
  };

  return (
    <React.Fragment>
      <Box
        component="header"
        sx={{
          borderBottom: '1px solid var(--mui-palette-divider)',
          backgroundColor: 'var(--mui-palette-background-paper)',
          position: 'sticky',
          top: 0,
          zIndex: 'var(--mui-zIndex-appBar)',
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between', minHeight: '64px', px: 2 }}
        >
          <Stack sx={{ alignItems: 'center' }} direction="row" spacing={2}>
            <IconButton
              onClick={(): void => {
                setOpenNav(true);
              }}
              sx={{ display: { lg: 'none' } }}
            >
              <ListIcon />
            </IconButton>
            <Tooltip title="Call">
              <IconButton onClick={handlePhoneCallClick} disabled={isLoading}>
                <PhoneCallIcon />
              </IconButton>
            </Tooltip>
          </Stack>
          <Stack sx={{ alignItems: 'center' }} direction="row" spacing={2}>
            <Tooltip title="Contacts">
              <IconButton>
                <UsersIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Notifications">
              <Badge badgeContent={4} color="success" variant="dot">
                <IconButton>
                  <BellIcon />
                </IconButton>
              </Badge>
            </Tooltip>
            <Avatar
              onClick={userPopover.handleOpen}
              ref={userPopover.anchorRef}
              src="/assets/avatar.png"
              sx={{ cursor: 'pointer' }}
            />
          </Stack>
        </Stack>
      </Box>
      <UserPopover anchorEl={userPopover.anchorRef.current} onClose={userPopover.handleClose} open={userPopover.open} />
      <MobileNav
        onClose={() => {
          setOpenNav(false);
        }}
        open={openNav}
      />
      <VoiceAgentModal
        isOpen={isVoiceModalOpen}
        onClose={handleCloseVoiceModal}
        connectionInfo={connectionInfo}
      />
    </React.Fragment>
  );
}
