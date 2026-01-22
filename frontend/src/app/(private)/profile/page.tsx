'use client';

import { Box, Container, Typography, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { RootState } from '@/libs/redux/store';
import { ProfileSettings } from '@/components/pages/profile/ProfileSettings';
import { ErrorScreen } from '@/components/common/screens/ErrorScreen';
import { CenteredScreen } from '@/components/common';

export default function ProfilePage() {
    const { currentUser, loading } = useSelector((state: RootState) => state.user);

    if (loading) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    if (!currentUser) {
        return (
            <ErrorScreen
                title="Profile unavailable"
                description="We couldn't load your profile right now. Please try again later."
                onRetry={() => window.location.reload()}
            />
        );
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
            <Container maxWidth="lg">
                <Typography variant="h4" mb={4}>Profile</Typography>
                <ProfileSettings />
            </Container>
        </Box>
    );
}
