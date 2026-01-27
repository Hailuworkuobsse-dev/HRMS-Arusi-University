import React, { useState } from 'react';
import { Box, CssBaseline } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Topbar } from './Topbar';
import { Sidebar } from './Sidebar';

/**
 * A styled component for the header of the drawer.
 * It ensures that the content is aligned with the app bar.
 */
const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

export interface LayoutProps {
  /**
   * The main content to be rendered within the layout.
   */
  children: React.ReactNode;
}

/**
 * The main layout component for the application.
 * It integrates the `Topbar` and `Sidebar` to provide a consistent structure.
 *
 * @param {LayoutProps} props The props for the component.
 * @returns {JSX.Element} The rendered component.
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [open, setOpen] = useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Topbar onMenuClick={open ? handleDrawerClose : handleDrawerOpen} />
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        {children}
      </Box>
    </Box>
  );
};
