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
  statusColor?: string,
  sx?: SxProps<Theme>
): SensorIconResult => {
  const name = sensorName.toLowerCase();
  const val = value ?? 0;
  const iconColor = statusColor || '#10B981';

  const iconSx: SxProps<Theme> = {
    fontSize: 20,
    transition: 'all 0.3s ease',
    color: iconColor,
    ...sx,
  };

  if (name.includes('temperature') || name.includes('temp')) {
    if (val > 30 || status === 'critical') {
      return {
        icon: <LocalFireDepartmentIcon sx={iconSx} />,
        label: 'Hot',
      };
    } else if (val < 18) {
      return {
        icon: <AcUnitIcon sx={iconSx} />,
        label: 'Cold',
      };
    } else if (val >= 25 && val <= 30) {
      return {
        icon: <ThermostatIcon sx={iconSx} />,
        label: 'Warm',
      };
    }
    return {
      icon: <ThermostatIcon sx={iconSx} />,
      label: 'Normal',
    };
  }


  if (name.includes('humidity') || name.includes('humid')) {
    if (val > 70 || (status === 'critical' && val > 60)) {
      return {
        icon: <WaterIcon sx={iconSx} />,
        label: 'Humid',
      };
    } else if (val < 30 || (status === 'critical' && val < 40)) {
      return {
        icon: <AirIcon sx={iconSx} />,
        label: 'Dry',
      };
    }
    return {
      icon: <WaterDropIcon sx={iconSx} />,
      label: 'Normal',
    };
  }

  if (name.includes('gas') || name.includes('co') || name.includes('lpg') || name.includes('mq')) {
    if (status === 'critical') {
      return {
        icon: <WarningAmberIcon sx={{ ...iconSx, animation: 'pulse 1s infinite' }} />,
        label: 'Danger',
      };
    } else if (status === 'warning') {
      return {
        icon: <CloudIcon sx={iconSx} />,
        label: 'Elevated',
      };
    }
    return {
      icon: <CloudIcon sx={iconSx} />,
      label: 'Safe',
    };
  }

  // Default sensor icon
  return {
    icon: <SensorsIcon sx={iconSx} />,
    label: status,
  };
};
