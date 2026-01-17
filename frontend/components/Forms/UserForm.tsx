'use client';
import { useState } from 'react';
import { Button, Stack, TextField, Grid, Box } from '@mui/material';

export type FieldConfig = {
    name: string;
    label: string;
    type?: 'text' | 'email' | 'password' | 'tel';
    multiline?: boolean;
    rows?: number;
    gridSize?: { xs?: number; sm?: number; md?: number };
};

interface UserFormProps<T extends Record<string, any>> {
    initialData: T;
    fields: FieldConfig[];
    onSubmit: (data: T) => void | Promise<void>;
    onCancel?: () => void;
}

export const UserForm = <T extends Record<string, any>>({
                                                            initialData,
                                                            fields,
                                                            onSubmit,
                                                            onCancel,
                                                        }: UserFormProps<T>) => {
    const [formData, setFormData] = useState<T>(initialData);
    const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

    const handleChange = (key: keyof T, value: string) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: '' }));
    };

    const handleSubmit = async () => {
        const dataToSend: any = { ...formData };

        if (!dataToSend.password) delete dataToSend.password;

        const validationErrors: Partial<Record<keyof T, string>> = {};

        fields.forEach((field) => {
            const value = formData[field.name as keyof T];
            if (!value && field.name !== 'password' && field.name !== 'bio') {
                validationErrors[field.name as keyof T] = 'Required';
            }
        });

        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) return;

        await onSubmit(dataToSend);
    };

    return (
        <Stack spacing={3}>
            <Grid container spacing={2}>
                {fields.map((field) => {
                    const gridSize = field.gridSize || { xs: 12 };

                    return (
                        <Grid item {...gridSize} key={field.name}>
                            <TextField
                                fullWidth
                                label={field.label}
                                type={field.type || 'text'}
                                value={formData[field.name as keyof T] || ''}
                                onChange={(e) => handleChange(field.name as keyof T, e.target.value)}
                                error={!!errors[field.name as keyof T]}
                                helperText={errors[field.name as keyof T]}
                                multiline={field.multiline}
                                rows={field.rows}
                            />
                        </Grid>
                    );
                })}
            </Grid>

            <Box display="flex" gap={2} justifyContent="flex-end">
                {onCancel && (
                    <Button variant="outlined" onClick={onCancel} size="large">
                        Cancel
                    </Button>
                )}
                <Button variant="contained" onClick={handleSubmit} size="large">
                    Save Changes
                </Button>
            </Box>
        </Stack>
    );
};
