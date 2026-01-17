// 'use client';
//
// import React from 'react';
// import { Box, Typography, Stack } from '@mui/material';
// import type { Sensor } from '@/data/mockSensors';
// import { getRelativeTime } from '@/data/mockSensors';
// import { getActivityIcon } from './SensorIcons';
//
// type SensorStats = {
//     critical: number;
//     warning: number;
//     health: string;
// };
//
// type Props = {
//     sensor: Sensor;
//     sensorStats: SensorStats;
// };
//
// export function RightSidebar({ sensor, sensorStats }: Props) {
//     return (
//         <Box
//             sx={{
//                 width: 280,
//                 backgroundColor: '#FFFFFF',
//                 borderLeft: '1px solid #E5E7EB',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 flexShrink: 0,
//             }}
//         >
//             {/* Sensor Stats */}
//             <Box sx={{ p: 3, borderBottom: '1px solid #E5E7EB' }}>
//                 <Typography
//                     variant="subtitle2"
//                     sx={{
//                         fontWeight: 700,
//                         mb: 2,
//                         color: '#6B7280',
//                         textTransform: 'uppercase',
//                     }}
//                 >
//                     {sensor.name} Stats
//                 </Typography>
//                 <Stack spacing={2}>
//                     <Box>
//                         <Typography variant="caption" color="text.secondary">
//                             Current Value
//                         </Typography>
//                         <Typography
//                             variant="h5"
//                             sx={{ fontWeight: 700, color: sensor.color }}
//                         >
//                             {sensor.currentValue} {sensor.unit}
//                         </Typography>
//                     </Box>
//                     <Box>
//                         <Typography variant="caption" color="text.secondary">
//                             Critical Alerts
//                         </Typography>
//                         <Typography
//                             variant="h5"
//                             sx={{ fontWeight: 700, color: '#EF4444' }}
//                         >
//                             {sensorStats.critical}
//                         </Typography>
//                     </Box>
//                     <Box>
//                         <Typography variant="caption" color="text.secondary">
//                             Warnings
//                         </Typography>
//                         <Typography
//                             variant="h5"
//                             sx={{ fontWeight: 700, color: '#F59E0B' }}
//                         >
//                             {sensorStats.warning}
//                         </Typography>
//                     </Box>
//                     <Box>
//                         <Typography variant="caption" color="text.secondary">
//                             Health Score
//                         </Typography>
//                         <Typography
//                             variant="h5"
//                             sx={{ fontWeight: 700, color: '#10B981' }}
//                         >
//                             {sensorStats.health}%
//                         </Typography>
//                     </Box>
//                 </Stack>
//             </Box>
//
//             {/* Alerts */}
//             <Box sx={{ p: 3, flex: 1, overflow: 'auto' }}>
//                 <Typography
//                     variant="subtitle2"
//                     sx={{
//                         fontWeight: 700,
//                         mb: 2,
//                         color: '#6B7280',
//                         textTransform: 'uppercase',
//                     }}
//                 >
//                     {sensor.name} Alerts
//                 </Typography>
//                 <Stack spacing={1.5}>
//                     {sensor.recentActivity.map((activity) => (
//                         <Box
//                             key={activity.id}
//                             sx={{
//                                 p: 1.5,
//                                 backgroundColor: '#F9FAFB',
//                                 borderRadius: 2,
//                                 borderLeft: `3px solid ${activity.color}`,
//                                 cursor: 'pointer',
//                                 transition: 'all 0.2s',
//                                 '&:hover': {
//                                     backgroundColor: '#F3F4F6',
//                                     transform: 'translateX(-4px)',
//                                 },
//                             }}
//                         >
//                             <Box display="flex" alignItems="center" gap={1} mb={0.5}>
//                                 <Box
//                                     sx={{
//                                         width: 24,
//                                         height: 24,
//                                         borderRadius: 1,
//                                         backgroundColor: activity.color,
//                                         display: 'flex',
//                                         alignItems: 'center',
//                                         justifyContent: 'center',
//                                     }}
//                                 >
//                                     {React.cloneElement(
//                                         getActivityIcon(
//                                             activity.type,
//                                         ) as React.ReactElement,
//                                         {
//                                             sx: { fontSize: 14, color: '#FFFFFF' },
//                                         },
//                                     )}
//                                 </Box>
//                                 <Typography
//                                     variant="body2"
//                                     sx={{ fontSize: 13, fontWeight: 600, flex: 1 }}
//                                 >
//                                     {activity.title}
//                                 </Typography>
//                             </Box>
//                             <Typography
//                                 variant="caption"
//                                 color="text.secondary"
//                                 sx={{ display: 'block', ml: 4 }}
//                             >
//                                 {activity.description}
//                             </Typography>
//                             <Typography
//                                 variant="caption"
//                                 color="text.secondary"
//                                 sx={{ display: 'block', ml: 4, mt: 0.5 }}
//                             >
//                                 {getRelativeTime(activity.timestamp)}
//                             </Typography>
//                         </Box>
//                     ))}
//                 </Stack>
//             </Box>
//         </Box>
//     );
// }
