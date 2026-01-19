'use client';
import { Box, Card, Typography, Chip } from '@mui/material';
import type { SensorSchema } from '@/interfaces';

interface GeneralSectionProps {
    sensors: SensorSchema[];
    isConnected: boolean;
}

const GeneralSection = ({ sensors, isConnected }: GeneralSectionProps) => {
    const criticalSensors = sensors.filter((s) => s.status === 'critical');
    const warningSensors = sensors.filter((s) => s.status === 'warning');

    const getStatusMessage = () => {
        if (!isConnected) {
            return {
                title: 'Device Not Connected',
                subtitle: 'YOUR ARDUINO IS NOT CONNECTED',
                icon: 'error_outline',
                color: '#EF4444',
                bgColor: '#FEE2E2',
            };
        }

        if (criticalSensors.length > 0) {
            return {
                title: 'Critical Situation!',
                subtitle: 'Fire detected! Check your home immediately',
                icon: 'local_fire_department',
                color: '#EF4444',
                bgColor: '#FEE2E2',
            };
        }

        if (warningSensors.length > 0) {
            return {
                title: 'Attention Required',
                subtitle: `${warningSensors.length} sensor(s) showing deviation from normal`,
                icon: 'warning',
                color: '#F59E0B',
                bgColor: '#FEF3C7',
            };
        }

        return {
            title: 'Everything is Safe',
            subtitle: 'All systems operating normally',
            icon: 'check_circle',
            color: '#10B981',
            bgColor: '#D1FAE5',
        };
    };

    const status = getStatusMessage();

    return (
        <Card
            sx={{
                background: `linear-gradient(135deg, ${status.bgColor} 0%, ${status.bgColor}99 100%)`,
                border: `2px solid ${status.color}30`,
                mb: 3,
            }}
        >
            <Box p={3} display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                    <Typography variant="h4" fontWeight="bold" color={status.color} mb={0.5}>
                        {status.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {status.subtitle}
                    </Typography>
                </Box>
                <Chip
                    label={isConnected ? 'Online' : 'Offline'}
                    color={isConnected ? 'success' : 'error'}
                    sx={{
                        height: 32,
                        fontSize: 14,
                        fontWeight: 600,
                        '& .MuiChip-icon': {
                            fontSize: 18,
                        }
                    }}
                />
            </Box>
        </Card>
    );
};

export default GeneralSection;
