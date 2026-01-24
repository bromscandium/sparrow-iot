import { Box, Stack, Typography, Switch } from '@mui/material';

type NotificationsSectionProps = {
    alertsEnabled: boolean;
    emailNotifications: boolean;
    onChange: (key: 'alerts_enabled' | 'email_notifications', value: boolean) => void;
};

type RowWithSwitchProps = {
    title: string;
    description?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
};

function RowWithSwitch({ title, description, checked, onChange }: RowWithSwitchProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2,
            }}
        >
            <Box>
                <Typography variant="body2" fontWeight={600}>
                    {title}
                </Typography>
                {description && (
                    <Typography variant="caption" color="text.secondary">
                        {description}
                    </Typography>
                )}
            </Box>
            <Switch checked={checked} onChange={(e) => onChange(e.target.checked)} />
        </Box>
    );
}

export function NotificationsSection({ alertsEnabled, emailNotifications, onChange }: NotificationsSectionProps) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Notifications
            </Typography>

            <Stack spacing={1.75} mb={3}>
                <RowWithSwitch
                    title="Alerts enabled"
                    description="Receive alerts when any sensor goes into a critical state."
                    checked={alertsEnabled}
                    onChange={(value) => onChange('alerts_enabled', value)}
                />
                <RowWithSwitch
                    title="Email notifications"
                    description="Send alerts to your email address."
                    checked={emailNotifications}
                    onChange={(value) => onChange('email_notifications', value)}
                />
            </Stack>
        </>
    );
}
