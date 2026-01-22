interface AdminSensorPageProps {
    params: Promise<{ deviceId: string; sensorId: string }>;
}

export default async function AdminSensorPage({ params }: AdminSensorPageProps) {
    const { deviceId, sensorId } = await params;
    return (
        <div>
            <h1>Admin - Sensor: {sensorId}</h1>
            <p>Device: {deviceId}</p>
            <p>Not implemented</p>
        </div>
    );
}
