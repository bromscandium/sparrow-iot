'use client';
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#10B981',
            light: '#34D399',
            dark: '#059669',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#1095c1',
            light: '#1ab3e6',
            dark: '#08769b',
            contrastText: '#ffffff',
        },
        background: {
            default: '#F8FAFC',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1F2937',
            secondary: '#6B7280',
        },
        divider: '#E5E7EB',
        success: {
            main: '#10B981',
            light: '#34D399',
            dark: '#059669',
        },
        error: {
            main: '#EF4444',
            light: '#F87171',
            dark: '#DC2626',
        },
        warning: {
            main: '#F59E0B',
            light: '#FBBF24',
            dark: '#D97706',
        },
        info: {
            main: '#3B82F6',
            light: '#60A5FA',
            dark: '#2563EB',
        },
    },
    typography: {
        fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Cantarell, "Noto Sans", sans-serif',
        h4: {
            fontWeight: 700,
            fontSize: 32,
            lineHeight: 1.2,
            color: '#111827',
        },
        h6: {
            fontWeight: 600,
            fontSize: 18,
            lineHeight: 1.4,
            color: '#1F2937',
        },
        body1: {
            fontSize: 15,
            lineHeight: 1.6,
            color: '#374151',
        },
        body2: {
            fontSize: 14,
            lineHeight: 1.5,
            color: '#6B7280',
        },
        caption: {
            fontSize: 12,
            lineHeight: 1.4,
            color: '#9CA3AF',
        },
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 10,
                    padding: '10px 24px',
                    fontSize: 15,
                    transition: 'all 0.2s ease',
                },
                contained: {
                    boxShadow: '0 2px 8px rgba(16, 185, 129, 0.2)',
                    '&:hover': {
                        boxShadow: '0 6px 20px rgba(16, 185, 129, 0.35)',
                        transform: 'translateY(-2px)',
                    },
                },
                outlined: {
                    borderWidth: 2,
                    borderColor: '#D1D5DB',
                    color: '#374151',
                    '&:hover': {
                        borderWidth: 2,
                        borderColor: '#10B981',
                        backgroundColor: 'rgba(16, 185, 129, 0.05)',
                        color: '#059669',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    border: '1px solid #E5E7EB',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)',
                        borderColor: '#D1D5DB',
                    },
                    '&.sensor-main-card': {
                        borderRadius: 20,
                        border: '1px solid #E5E7EB',
                        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
                    },
                },
            },
        },
        MuiCardContent: {
            styleOverrides: {
                root: {
                    '&:last-child': {
                        paddingBottom: 24,
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 10,
                        backgroundColor: '#FFFFFF',
                        transition: 'all 0.2s ease',
                        '& fieldset': {
                            borderColor: '#E5E7EB',
                            borderWidth: 2,
                        },
                        '&:hover': {
                            backgroundColor: '#FFFFFF',
                            '& fieldset': {
                                borderColor: '#CBD5E1',
                            },
                        },
                        '&.Mui-focused': {
                            backgroundColor: '#FFFFFF',
                            '& fieldset': {
                                borderColor: '#10B981',
                                borderWidth: 2,
                            },
                        },
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: 14,
                        fontWeight: 600,
                        color: '#6B7280',
                        '&.Mui-focused': {
                            color: '#10B981',
                            fontWeight: 600,
                        },
                    },
                    '& .MuiInputBase-input': {
                        fontSize: 15,
                        fontWeight: 500,
                        color: '#111827',
                    },
                },
            },
        },
        MuiAvatar: {
            styleOverrides: {
                root: {
                    '&.profile-avatar': {
                        width: 88,
                        height: 88,
                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                        fontSize: 36,
                        fontWeight: 700,
                        boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
                        border: '4px solid #FFFFFF',
                    },
                    '&.profile-avatar-edit': {
                        width: 100,
                        height: 100,
                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                        fontSize: 40,
                        fontWeight: 700,
                        boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
                        border: '5px solid #FFFFFF',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 700,
                    fontSize: 11,
                    height: 26,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                    '&.status-active': {
                        backgroundColor: '#D1FAE5',
                        color: '#065F46',
                        border: '2px solid #10B981',
                    },
                    '&.editing-badge': {
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        color: '#059669',
                        border: '2px solid #10B981',
                        fontWeight: 800,
                    },
                    '&.status-chip-online': {
                        backgroundColor: '#FFFFFF',
                        color: '#10B981',
                        border: '2px solid #10B981',
                        fontWeight: 700,
                        fontSize: 11,
                        textTransform: 'uppercase',
                        letterSpacing: 0.8,
                    },
                    '&.filter-chip-active': {
                        backgroundColor: '#3B82F6',
                        color: '#FFFFFF',
                        fontWeight: 600,
                        fontSize: 13,
                        '&:hover': {
                            backgroundColor: '#2563EB',
                        },
                    },
                    '&.filter-chip': {
                        backgroundColor: '#F3F4F6',
                        color: '#6B7280',
                        fontWeight: 600,
                        fontSize: 13,
                        '&:hover': {
                            backgroundColor: '#E5E7EB',
                        },
                    },
                    '&.status-chip-normal': {
                        backgroundColor: '#D1FAE5',
                        color: '#065F46',
                        border: '2px solid #10B981',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: 0.8,
                    },
                    '&.status-chip-warning': {
                        backgroundColor: '#FEF3C7',
                        color: '#92400E',
                        border: '2px solid #F59E0B',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: 0.8,
                    },
                    '&.status-chip-critical': {
                        backgroundColor: '#FEE2E2',
                        color: '#991B1B',
                        border: '2px solid #EF4444',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: 0.8,
                    },
                    '&.sensor-type-chip': {
                        backgroundColor: '#F3F4F6',
                        color: '#374151',
                        fontWeight: 600,
                        fontSize: 13,
                        textTransform: 'capitalize',
                        height: 28,
                    },
                },
            },
        },
        MuiSwitch: {
            styleOverrides: {
                root: {
                    '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#10B981',
                        '& + .MuiSwitch-track': {
                            backgroundColor: '#10B981',
                            opacity: 0.5,
                        },
                    },
                    '& .MuiSwitch-track': {
                        backgroundColor: '#D1D5DB',
                    },
                },
            },
        },
        MuiDivider: {
            styleOverrides: {
                root: {
                    borderColor: '#E5E7EB',
                    borderWidth: 1,
                },
            },
        },
        MuiMenuItem: {
            styleOverrides: {
                root: {
                    fontSize: 15,
                    fontWeight: 500,
                    padding: '10px 16px',
                    color: '#374151',
                    '&:hover': {
                        backgroundColor: 'rgba(16, 185, 129, 0.08)',
                        color: '#059669',
                    },
                    '&.Mui-selected': {
                        backgroundColor: 'rgba(16, 185, 129, 0.12)',
                        color: '#059669',
                        fontWeight: 600,
                        '&:hover': {
                            backgroundColor: 'rgba(16, 185, 129, 0.18)',
                        },
                    },
                },
            },
        },
        MuiFormControlLabel: {
            styleOverrides: {
                root: {
                    '& .MuiTypography-root': {
                        fontSize: 15,
                        fontWeight: 500,
                        color: '#374151',
                    },
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    '&.back-button': {
                        backgroundColor: '#FFFFFF',
                        border: '2px solid #E5E7EB',
                        borderRadius: 12,
                        width: 44,
                        height: 44,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                            backgroundColor: '#F9FAFB',
                            borderColor: '#10B981',
                            transform: 'translateY(-2px)',
                        },
                    },
                },
            },
        },
        MuiToggleButtonGroup: {
            styleOverrides: {
                root: {
                    '&.time-range-toggle': {
                        backgroundColor: '#F9FAFB',
                        padding: 4,
                        borderRadius: 12,
                        border: '1px solid #E5E7EB',
                    },
                },
            },
        },
        MuiToggleButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: 14,
                    padding: '8px 20px',
                    border: 'none',
                    borderRadius: '8px !important',
                    color: '#6B7280',
                    margin: '0 2px',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                        backgroundColor: '#E5E7EB',
                    },
                    '&.Mui-selected': {
                        backgroundColor: '#10B981 !important',
                        color: '#FFFFFF !important',
                        boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)',
                        '&:hover': {
                            backgroundColor: '#059669 !important',
                        },
                    },
                },
            },
        },
        MuiBox: {
            styleOverrides: {
                root: {
                    '&.profile-page-container': {
                        backgroundColor: '#F8FAFC',
                        minHeight: '100vh',
                        padding: '32px',
                    },
                    '&.session-indicator-active': {
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: '#10B981',
                        boxShadow: '0 0 12px rgba(16, 185, 129, 0.6)',
                    },
                    '&.avatar-overlay-wrapper': {
                        position: 'relative',
                        width: 'fit-content',
                        cursor: 'pointer',
                        '&:hover .avatar-overlay': {
                            opacity: 1,
                        },
                        '&:hover .avatar-inner': {
                            transform: 'scale(1.05)',
                        },
                    },
                    '&.avatar-inner': {
                        position: 'relative',
                        width: 110,
                        height: 110,
                        borderRadius: '50%',
                        overflow: 'hidden',
                        transition: 'transform 0.3s ease',
                    },
                    '&.avatar-overlay': {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.6)',
                        borderRadius: '50%',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        gap: '4px',
                    },
                    '&.sensor-detail-page': {
                        backgroundColor: '#F8FAFC',
                        minHeight: '100vh',
                        padding: '32px',
                    },
                    '&.sensor-circle': {
                        width: 240,
                        height: 240,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: '8px solid rgba(255, 255, 255, 0.2)',
                    },
                    '&.sensor-inner': {
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 1,
                    },
                    '&.stat-card': {
                        backgroundColor: '#FFFFFF',
                        padding: '16px',
                        borderRadius: 12,
                        border: '2px solid #E5E7EB',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                            borderColor: '#10B981',
                            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.1)',
                            transform: 'translateY(-2px)',
                        },
                    },
                    '&.tech-spec-box': {
                        backgroundColor: '#FFFFFF',
                        padding: '14px 18px',
                        borderRadius: 12,
                        border: '2px solid #E5E7EB',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                            borderColor: '#CBD5E1',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                        },
                    },
                    '&.chart-container': {
                        width: '100%',
                        position: 'relative',
                        padding: '16px',
                        backgroundColor: '#FAFBFC',
                        borderRadius: 12,
                        border: '1px solid #E5E7EB',
                    },
                    '&.readings-list': {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.5,
                    },
                    '&.reading-item': {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px',
                        backgroundColor: '#F9FAFB',
                        borderRadius: 10,
                        border: '1px solid #E5E7EB',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                            backgroundColor: '#F3F4F6',
                            borderColor: '#CBD5E1',
                            transform: 'translateX(4px)',
                        },
                    },
                    '&.reading-icon': {
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                    },
                    '&.info-list': {
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                    },
                    '&.info-item': {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingBottom: 2,
                        borderBottom: '1px solid #E5E7EB',
                        '&:last-child': {
                            borderBottom: 'none',
                            paddingBottom: 0,
                        },
                    },
                },
            },
        },
        MuiSvgIcon: {
            styleOverrides: {
                root: {
                    '&.avatar-camera-icon': {
                        fontSize: 32,
                        color: '#FFFFFF',
                    },
                    '&.temp-icon': {
                        fontSize: 32,
                        color: '#FFFFFF',
                    },
                    '&.sensor-icon': {
                        fontSize: 48,
                        color: '#FFFFFF',
                        filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.2))',
                    },
                },
            },
        },
        MuiTypography: {
            styleOverrides: {
                root: {
                    '&.temp-value': {
                        fontSize: 56,
                        fontWeight: 800,
                        color: '#FFFFFF',
                        lineHeight: 1,
                    },
                    '&.sensor-value': {
                        fontSize: 54,
                        fontWeight: 800,
                        color: '#FFFFFF',
                        lineHeight: 1,
                        textShadow: '0 2px 12px rgba(0, 0, 0, 0.2)',
                    },
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: {
                    backgroundColor: '#FFFFFF',
                    color: '#111827',
                },
            },
        },
        MuiDialogContent: {
            styleOverrides: {
                root: {
                    backgroundColor: '#FFFFFF',
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        backgroundColor: '#FFFFFF',
                    },
                    '& .MuiInputBase-input': {
                        color: '#111827',
                    },
                },
            },
        },
    },
});

export const sidebarTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#10B981',
            light: '#34D399',
            dark: '#059669',
        },
        background: {
            default: '#1a2332',
            paper: '#1f2937',
        },
        text: {
            primary: '#F3F4F6',
            secondary: '#9CA3AF',
        },
        divider: '#374151',
        success: {
            main: '#10B981',
        },
        error: {
            main: '#EF4444',
        },
    },
    typography: {
        fontFamily:
            'system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Cantarell, "Noto Sans", sans-serif',
    },
    shape: {
        borderRadius: 8,
    },
    components: {
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    marginBottom: 4,
                    paddingLeft: 16,
                    paddingRight: 16,
                    paddingTop: 12,
                    paddingBottom: 12,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    },
                    '&.Mui-selected': {
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        borderLeft: '3px solid #10B981',
                        '&:hover': {
                            backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        },
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    '&.device-status-on': {
                        height: 20,
                        fontSize: 10,
                        fontWeight: 700,
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        color: '#10B981',
                        border: '1px solid #10B981',
                    },
                    '&.device-status-off': {
                        height: 20,
                        fontSize: 10,
                        fontWeight: 700,
                        backgroundColor: 'rgba(239, 68, 68, 0.2)',
                        color: '#EF4444',
                        border: '1px solid #EF4444',
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    '&.add-device-button': {
                        marginTop: 16,
                        color: '#D1D5DB',
                        borderColor: '#374956',
                        textTransform: 'none',
                        fontWeight: 500,
                        fontSize: 14,
                        paddingTop: 8,
                        paddingBottom: 8,
                        '&:hover': {
                            borderColor: '#10B981',
                            backgroundColor: 'rgba(16, 185, 129, 0.08)',
                            color: '#10B981',
                        },
                    },
                },
            },
        },
        MuiTypography: {
            styleOverrides: {
                root: {
                    '&.sidebar-logo': {
                        fontSize: 18,
                        fontWeight: 700,
                        color: '#ffffff',
                    },
                    '&.sidebar-title': {
                        fontSize: 20,
                        fontWeight: 600,
                    },
                    '&.sidebar-section-title': {
                        fontSize: 11,
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: 1.2,
                        color: '#6B7280',
                    },
                },
            },
        },
        MuiBox: {
            styleOverrides: {
                root: {
                    '&.sidebar-logo-box': {
                        width: 44,
                        height: 44,
                        backgroundColor: '#10B981',
                        borderRadius: 12,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                    },
                },
            },
        },
    },
});
