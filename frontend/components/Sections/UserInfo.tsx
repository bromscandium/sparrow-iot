'use client';

import {
    Box,
    Card,
    CardContent,
    Avatar,
    Typography,
    Chip,
    Button,
    TextField,
    Stack
} from '@mui/material';
import { useState, useRef } from 'react';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

interface UserInfoProps {
    username: string;
    email: string;
    registeredAt: string;
    status: string;
    phone?: string;
    onUpdate?: (data: { username: string; email: string; phone: string }) => void;
}

export const UserInfo = ({
                             username,
                             email,
                             registeredAt,
                             status,
                             phone = '',
                             onUpdate
                         }: UserInfoProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        username,
        email,
        phone,
    });

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleSave = () => {
        onUpdate?.(formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({ username, email, phone });
        setAvatarPreview(null);
        setIsEditing(false);
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarPreview(URL.createObjectURL(file));
    };

    return (
        <Card>
            <CardContent>
                {isEditing ? (
                    <Stack spacing={3}>
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Box>
                                <Typography variant="h6" mb={0.5}>
                                    Edit Profile
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Update your account information
                                </Typography>
                            </Box>
                            <Chip label="EDITING" size="small" color="primary" />
                        </Box>

                        <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    width: { xs: 100, sm: 110 },
                                    height: { xs: 100, sm: 110 },
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    '&:hover .avatar-overlay': {
                                        opacity: 1,
                                    },
                                    '&:hover .avatar-inner': {
                                        transform: 'scale(1.05)',
                                    },
                                }}
                                onClick={handleAvatarClick}
                            >
                                <Box
                                    className="avatar-inner"
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        transition: 'transform 0.3s ease',
                                    }}
                                >
                                    <Avatar
                                        src={avatarPreview || undefined}
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            fontSize: { xs: 36, sm: 40 },
                                            fontWeight: 700,
                                            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                                            border: '5px solid #fff',
                                        }}
                                    >
                                        {!avatarPreview && formData.username[0].toUpperCase()}
                                    </Avatar>
                                </Box>

                                <Box
                                    className="avatar-overlay"
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        backgroundColor: 'rgba(0,0,0,0.6)',
                                        borderRadius: '50%',
                                        opacity: 0,
                                        transition: 'opacity 0.3s ease',
                                        zIndex: 10,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff',
                                    }}
                                >
                                    <PhotoCameraIcon sx={{ fontSize: 28 }} />
                                </Box>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={handleAvatarChange}
                                />
                            </Box>

                            <Typography variant="caption" color="text.secondary">
                                Click to change avatar
                            </Typography>
                        </Box>

                        <Box
                            display="flex"
                            gap={2}
                            flexDirection={{ xs: 'column', sm: 'row' }}
                        >
                            <TextField
                                fullWidth
                                label="Username"
                                value={formData.username}
                                onChange={(e) =>
                                    setFormData({ ...formData, username: e.target.value })
                                }
                                sx={{ flex: { xs: 1, sm: '0 1 33%' } }}
                            />

                            <TextField
                                fullWidth
                                label="Email Address"
                                type="email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                sx={{ flex: { xs: 1, sm: '0 1 33%' } }}
                            />

                            <TextField
                                fullWidth
                                label="Phone Number"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({ ...formData, phone: e.target.value })
                                }
                                sx={{ flex: { xs: 1, sm: '0 1 33%' } }}
                            />
                        </Box>

                        <Box display="flex" gap={2} justifyContent="flex-end">
                            <Button variant="outlined" onClick={handleCancel} size="large">
                                Cancel
                            </Button>
                            <Button variant="contained" onClick={handleSave} size="large">
                                Save Changes
                            </Button>
                        </Box>
                    </Stack>
                ) : (
                    <Box display="flex" alignItems="center" gap={3}>
                        <Avatar
                            sx={{
                                width: { xs: 72, sm: 88 },
                                height: { xs: 72, sm: 88 },
                                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                                fontSize: { xs: 28, sm: 36 },
                                fontWeight: 700,
                                border: '4px solid #fff',
                            }}
                        >
                            {username[0].toUpperCase()}
                        </Avatar>

                        <Box flex={1}>
                            <Box display="flex" alignItems="center" gap={2} mb={0.5}>
                                <Typography variant="h6">{username}</Typography>
                                <Chip
                                    label={status}
                                    size="small"
                                    sx={{
                                        backgroundColor: '#D1FAE5',
                                        color: '#065F46',
                                        border: '2px solid #10B981',
                                        fontWeight: 700,
                                        fontSize: 11,
                                    }}
                                />
                            </Box>

                            <Typography variant="body2" color="text.secondary">
                                {email}
                            </Typography>

                            {phone && (
                                <Typography variant="body2" color="text.secondary">
                                    {phone}
                                </Typography>
                            )}

                            <Typography variant="caption" color="text.secondary">
                                Registered: {registeredAt}
                            </Typography>
                        </Box>

                        <Button variant="outlined" onClick={() => setIsEditing(true)}>
                            Edit
                        </Button>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};
