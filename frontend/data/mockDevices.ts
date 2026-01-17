export interface Device {
    id: string;
    name: string;
    location: string;
    isOnline: boolean;
    lastSeen: string;
    sensorIds: string[];
}

export const mockDevices: Device[] = [
    {
        id: '1',
        name: 'Living Room',
        location: 'Home',
        isOnline: true,
        lastSeen: new Date().toISOString(),
        sensorIds: ['temp-01', 'humid-01', 'light-01', 'press-01'],
    },
    {
        id: '2',
        name: 'Bedroom',
        location: 'Home',
        isOnline: true,
        lastSeen: new Date().toISOString(),
        sensorIds: ['temp-01', 'humid-01'],
    },
    {
        id: '3',
        name: 'Kitchen',
        location: 'Home',
        isOnline: false,
        lastSeen: new Date(Date.now() - 3600000).toISOString(),
        sensorIds: ['temp-01', 'press-01'],
    },
];
