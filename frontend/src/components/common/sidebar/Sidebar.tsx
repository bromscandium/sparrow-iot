'use client';

import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { DesktopSidebar } from './DesktopSidebar';
import { MobileSidebar } from './MobileSidebar';

export const Sidebar = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return isMobile ? <MobileSidebar /> : <DesktopSidebar />;
};

export { DesktopSidebar } from './DesktopSidebar';
export { MobileSidebar } from './MobileSidebar';
export { SidebarContent } from './SidebarContent';
