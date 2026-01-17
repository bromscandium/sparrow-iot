'use client';

import React from 'react';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import LightModeIcon from '@mui/icons-material/LightMode';
import CompressIcon from '@mui/icons-material/Compress';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';

export const iconMap: Record<string, React.ReactNode> = {
    thermostat: <ThermostatIcon className="sensor-icon" />,
    water_drop: <WaterDropIcon className="sensor-icon" />,
    light_mode: <LightModeIcon className="sensor-icon" />,
    compress: <CompressIcon className="sensor-icon" />,
};

export const getIconSmall = (iconName: string) => {
    const style = { fontSize: 18, color: '#FFFFFF' };
    switch (iconName) {
        case 'thermostat': return <ThermostatIcon sx={style} />;
        case 'water_drop': return <WaterDropIcon sx={style} />;
        case 'light_mode': return <LightModeIcon sx={style} />;
        case 'compress': return <CompressIcon sx={style} />;
        default: return null;
    }
};

export const getActivityIcon = (type: string) => {
    const style = { fontSize: 20, color: '#FFFFFF' };
    switch (type) {
        case 'alert': return <WarningIcon sx={style} />;
        case 'normal': return <CheckCircleIcon sx={style} />;
        case 'info': return <InfoIcon sx={style} />;
        case 'warning': return <WarningIcon sx={style} />;
        default: return <InfoIcon sx={style} />;
    }
};
