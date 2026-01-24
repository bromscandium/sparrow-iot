'use client';

import { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    Box,
    Typography,
    IconButton,
    List,
    ListItem,
    ListItemText,
    CircularProgress,
    Button,
    Stack,
    Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { notificationApi } from '@/api/notifications';
import { NotificationRead } from '@/interfaces';

type NotificationsModalProps = {
    open: boolean;
    onClose: () => void;
};

export function NotificationsModal({ open, onClose }: NotificationsModalProps) {
    const [notifications, setNotifications] = useState<NotificationRead[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (open) {
            fetchNotifications();
        }
    }, [open]);

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const data = await notificationApi.getAll();
            setNotifications(data);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMarkAsRead = async (id: number) => {
        try {
            await notificationApi.markRead(id);
            setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
            );
        } catch (error) {
            console.error('Failed to mark as read:', error);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await notificationApi.delete(id);
            setNotifications((prev) => prev.filter((n) => n.id !== id));
        } catch (error) {
            console.error('Failed to delete notification:', error);
        }
    };

    const handleMarkAllRead = async () => {
        const unreadNotifications = notifications.filter((n) => !n.is_read);
        for (const notification of unreadNotifications) {
            await handleMarkAsRead(notification.id);
        }
    };

    const unreadCount = notifications.filter((n) => !n.is_read).length;

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="h6" fontWeight={600}>
                            Notifications
                        </Typography>
                        {unreadCount > 0 && (
                            <Chip
                                label={`${unreadCount} unread`}
                                size="small"
                                color="primary"
                            />
                        )}
                    </Stack>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>
            <DialogContent dividers>
                {loading ? (
                    <Box display="flex" justifyContent="center" py={4}>
                        <CircularProgress />
                    </Box>
                ) : notifications.length === 0 ? (
                    <Box py={4} textAlign="center">
                        <Typography color="text.secondary">
                            No notifications yet.
                        </Typography>
                    </Box>
                ) : (
                    <>
                        {unreadCount > 0 && (
                            <Box mb={2}>
                                <Button
                                    size="small"
                                    startIcon={<DoneAllIcon />}
                                    onClick={handleMarkAllRead}
                                >
                                    Mark all as read
                                </Button>
                            </Box>
                        )}
                        <List disablePadding>
                            {notifications.map((notification) => (
                                <ListItem
                                    key={notification.id}
                                    sx={{
                                        bgcolor: notification.is_read ? 'transparent' : 'action.hover',
                                        borderRadius: 1,
                                        mb: 1,
                                    }}
                                    secondaryAction={
                                        <Stack direction="row" spacing={0.5}>
                                            {!notification.is_read && (
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleMarkAsRead(notification.id)}
                                                    title="Mark as read"
                                                >
                                                    <DoneAllIcon fontSize="small" />
                                                </IconButton>
                                            )}
                                            <IconButton
                                                size="small"
                                                onClick={() => handleDelete(notification.id)}
                                                title="Delete"
                                                color="error"
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Stack>
                                    }
                                >
                                    <ListItemText
                                        primary={notification.message}
                                        secondary={new Date(notification.created_at).toLocaleString()}
                                        primaryTypographyProps={{
                                            fontWeight: notification.is_read ? 400 : 600,
                                        }}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
