import { useState, useRef } from 'react';
import {
    Box,
    Card,
    CardContent,
    Avatar,
    Typography,
    Button,
    TextField,
    Stack
} from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import {UserAvatar} from "@/components";

interface UserInfoProps {
    name: string;
    email: string;
    createdAt: string;
    onUpdate: (data: { name: string; email: string }) => void;
}

export const UserInfo = ({ name, email, createdAt, onUpdate }: UserInfoProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name, email });
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleSave = () => {
        onUpdate(formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData({ name, email });
        setAvatarPreview(null);
        setIsEditing(false);
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) setAvatarPreview(URL.createObjectURL(file));
    };

    if (isEditing) {
        return (
            <Card>
                <CardContent>
                    <Stack spacing={3}>
                        <Box>
                            <Typography variant="h6" mb={0.5}>Edit Profile</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Update your account information
                            </Typography>
                        </Box>

                        <Box display="flex" alignItems="flex-start" gap={3}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    width: 88,
                                    height: 88,
                                    flexShrink: 0,
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    '&:hover .avatar-overlay': { opacity: 1 },
                                }}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Avatar
                                    src={avatarPreview || undefined}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        fontSize: 36,
                                        fontWeight: 700,
                                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                                    }}
                                >
                                    {!avatarPreview && formData.name[0].toUpperCase()}
                                </Avatar>
                                <Box
                                    className="avatar-overlay"
                                    sx={{
                                        position: 'absolute',
                                        inset: 0,
                                        backgroundColor: 'rgba(0,0,0,0.6)',
                                        opacity: 0,
                                        transition: 'opacity 0.3s',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff',
                                    }}
                                >
                                    <PhotoCameraIcon />
                                </Box>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    hidden
                                    onChange={handleAvatarChange}
                                />
                            </Box>

                            <Stack spacing={2} flex={1}>
                                <TextField
                                    fullWidth
                                    label="Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                                <TextField
                                    fullWidth
                                    label="Email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </Stack>
                        </Box>

                        <Box display="flex" gap={2} justifyContent="flex-end">
                            <Button variant="outlined" onClick={handleCancel}>Cancel</Button>
                            <Button variant="contained" onClick={handleSave}>Save Changes</Button>
                        </Box>
                    </Stack>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardContent>
                <Stack spacing={3}>
                    <Box display="flex" alignItems="center" gap={3}>
                        <UserAvatar name={name} size="lg" showBorder />
                        <Box flex={1}>
                            <Typography variant="h5" fontWeight={600} mb={0.5}>{name}</Typography>
                            <Typography variant="body1" color="text.secondary" mb={0.5}>{email}</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Registered: {new Date(createdAt).toLocaleDateString()}
                            </Typography>
                        </Box>
                    </Box>
                    <Box display="flex" justifyContent="flex-end">
                        <Button variant="outlined" onClick={() => setIsEditing(true)}>Edit</Button>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
};
