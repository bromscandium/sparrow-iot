import { Severity } from '@/types';

export const getSeverityStyles = (severity: Severity) => {
  switch (severity) {
    case 'high':
      return {
        backgroundColor: '#FEE2E2',
        color: '#991B1B',
        label: 'HIGH',
      };
    case 'medium':
      return {
        backgroundColor: '#FEF3C7',
        color: '#92400E',
        label: 'MEDIUM',
      };
    case 'low':
      return {
        backgroundColor: '#DBEAFE',
        color: '#1E40AF',
        label: 'LOW',
      };
    case 'info':
      return {
        backgroundColor: '#D1FAE5',
        color: '#065F46',
        label: 'OK',
      };
  }
};
