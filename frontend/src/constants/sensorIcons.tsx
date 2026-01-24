import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import LightModeIcon from '@mui/icons-material/LightMode';
import CompressIcon from '@mui/icons-material/Compress';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';

export const sensorIconMap: Record<string, React.ReactNode> = {
    thermostat: <ThermostatIcon className="sensor-icon" />,
    water_drop: <WaterDropIcon className="sensor-icon" />,
    light_mode: <LightModeIcon className="sensor-icon" />,
    compress: <CompressIcon className="sensor-icon" />,
};

const smallIconStyle = { fontSize: 18, color: '#FFFFFF' };

export const getSensorIconSmall = (iconName: string): React.ReactNode => {
    switch (iconName) {
        case 'thermostat': return <ThermostatIcon sx={smallIconStyle} />;
        case 'water_drop': return <WaterDropIcon sx={smallIconStyle} />;
        case 'light_mode': return <LightModeIcon sx={smallIconStyle} />;
        case 'compress': return <CompressIcon sx={smallIconStyle} />;
        default: return null;
    }
};

const activityIconStyle = { fontSize: 20, color: '#FFFFFF' };

export const getActivityIcon = (type: string): React.ReactNode => {
    switch (type) {
        case 'alert':
        case 'warning': return <WarningIcon sx={activityIconStyle} />;
        case 'normal': return <CheckCircleIcon sx={activityIconStyle} />;
        case 'info':
        default: return <InfoIcon sx={activityIconStyle} />;
    }
};
