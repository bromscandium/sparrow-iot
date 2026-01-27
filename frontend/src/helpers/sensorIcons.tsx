import ThermostatIcon from '@mui/icons-material/Thermostat';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import WaterIcon from '@mui/icons-material/Water';
import AirIcon from '@mui/icons-material/Air';
import CloudIcon from '@mui/icons-material/Cloud';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import SensorsIcon from '@mui/icons-material/Sensors';
import type { SxProps, Theme } from '@mui/material';

interface SensorIconResult {
  icon: React.ReactNode;
  label: string;
}

export const getSensorIcon = (
  sensorName: string,
  value: number | null | undefined,
  status: string,
  sx?: SxProps<Theme>
): SensorIconResult => {
  const name = sensorName.toLowerCase();
  const val = value ?? 0;

  const iconSx: SxProps<Theme> = {
    fontSize: 20,
    transition: 'all 0.3s ease',
    ...sx,
  };

  // Temperature sensor
  if (name.includes('temperature') || name.includes('temp')) {
    if (val > 30 || status === 'critical') {
      return {
        icon: <LocalFireDepartmentIcon sx={{ ...iconSx, color: '#EF4444' }} />,
        label: 'Hot',
      };
    } else if (val < 18) {
      return {
        icon: <AcUnitIcon sx={{ ...iconSx, color: '#3B82F6' }} />,
        label: 'Cold',
      };
    } else if (val >= 25 && val <= 30) {
      return {
        icon: <ThermostatIcon sx={{ ...iconSx, color: '#F59E0B' }} />,
        label: 'Warm',
      };
    }
    return {
      icon: <ThermostatIcon sx={{ ...iconSx, color: '#10B981' }} />,
      label: 'Normal',
    };
  }

  // Humidity sensor
  if (name.includes('humidity') || name.includes('humid')) {
    if (val > 70 || (status === 'critical' && val > 60)) {
      return {
        icon: <WaterIcon sx={{ ...iconSx, color: '#3B82F6' }} />,
        label: 'Humid',
      };
    } else if (val < 30 || (status === 'critical' && val < 40)) {
      return {
        icon: <AirIcon sx={{ ...iconSx, color: '#F59E0B' }} />,
        label: 'Dry',
      };
    }
    return {
      icon: <WaterDropIcon sx={{ ...iconSx, color: '#10B981' }} />,
      label: 'Normal',
    };
  }

  // Gas sensors (CO, LPG)
  if (name.includes('gas') || name.includes('co') || name.includes('lpg') || name.includes('mq')) {
    if (status === 'critical') {
      return {
        icon: <WarningAmberIcon sx={{ ...iconSx, color: '#EF4444', animation: 'pulse 1s infinite' }} />,
        label: 'Danger',
      };
    } else if (status === 'warning') {
      return {
        icon: <CloudIcon sx={{ ...iconSx, color: '#F59E0B' }} />,
        label: 'Elevated',
      };
    }
    return {
      icon: <CloudIcon sx={{ ...iconSx, color: '#10B981' }} />,
      label: 'Safe',
    };
  }

  // Default sensor icon
  return {
    icon: <SensorsIcon sx={{ ...iconSx, color: status === 'critical' ? '#EF4444' : status === 'warning' ? '#F59E0B' : '#10B981' }} />,
    label: status,
  };
};
