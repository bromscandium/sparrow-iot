interface AdminSensorPageProps {
    params: Promise<{ deviceId: string; sensorId: string }>;
}

export default async function AdminSensorPage({ params }: AdminSensorPageProps) {
    const { deviceId, sensorId } = await params;

    // TODO: Implement admin sensor detail view
    // TODO: Add sensor configuration editing
    // TODO: Add sensor calibration settings
    // TODO: Add sensor data management (export, purge)
    return (
        <div>
            <h1>Admin - Sensor: {sensorId}</h1>
            <p>Device: {deviceId}</p>
            <p>TODO: Implement sensor management</p>
        </div>
    );
}
