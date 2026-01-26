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
    Stack,
    Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import { notificationApi } from '@/api/notifications';
import { NotificationRead } from '@/interfaces';
import { sidebarColors } from '@/constants';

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

    const unreadCount = notifications.filter((n) => !n.is_read).length;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    bgcolor: sidebarColors.background,
                    color: sidebarColors.text,
                    height: 500,
                    maxHeight: '80vh',
                },
            }}
        >
            <DialogTitle sx={{ bgcolor: sidebarColors.background, borderBottom: `1px solid ${sidebarColors.divider}`, pb: 2, flexShrink: 0 }}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="h6" fontWeight={600} color={sidebarColors.text}>
                            Notifications
                        </Typography>
                        {unreadCount > 0 && (
                            <Chip
                                label={`${unreadCount} unread`}
                                size="small"
                                sx={{
                                    bgcolor: sidebarColors.paper,
                                    color: sidebarColors.text,
                                }}
                            />
                        )}
                    </Stack>
                    <IconButton onClick={onClose} size="small" sx={{ color: sidebarColors.text }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>
            <DialogContent sx={{ bgcolor: sidebarColors.background, pt: 2, overflow: 'auto', flex: 1 }}>
                {loading ? (
                    <Box display="flex" justifyContent="center" py={4}>
                        <CircularProgress sx={{ color: sidebarColors.text }} />
                    </Box>
                ) : notifications.length === 0 ? (
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%',
                        }}
                    >
                        <Typography color={sidebarColors.textSecondary}>
                            No notifications yet.
                        </Typography>
                    </Box>
                ) : (
                    <List disablePadding>
                        {notifications.map((notification, index) => (
                            <ListItem
                                key={notification.id}
                                sx={{
                                    py: 1,
                                }}
                                secondaryAction={
                                    <Stack direction="row" spacing={0.5}>
                                        {!notification.is_read && (
                                            <IconButton
                                                size="small"
                                                onClick={() => handleMarkAsRead(notification.id)}
                                                title="Mark as read"
                                                sx={{ color: sidebarColors.text }}
                                            >
                                                <DoneAllIcon fontSize="small" />
                                            </IconButton>
                                        )}
                                        <IconButton
                                            size="small"
                                            onClick={() => handleDelete(notification.id)}
                                            title="Delete"
                                            sx={{ color: '#EF4444' }}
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
                                        color: notification.is_read ? sidebarColors.textSecondary : sidebarColors.text,
                                    }}
                                    secondaryTypographyProps={{
                                        color: sidebarColors.textSecondary,
                                    }}
                                />
                            </ListItem>
                        ))}
                    </List>
                )}
            </DialogContent>
        </Dialog>
    );
}
