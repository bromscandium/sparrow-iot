interface AdminDevicePageProps {
    params: Promise<{ deviceId: string }>;
}

export default async function AdminDevicePage({ params }: AdminDevicePageProps) {
    const { deviceId } = await params;

    // TODO: Implement admin device detail view
    // TODO: Add device configuration editing
    // TODO: Add sensor management for this device
    // TODO: Add device logs and diagnostics
    return (
        <div>
            <h1>Admin - Device: {deviceId}</h1>
            <p>TODO: Implement device management</p>
        </div>
    );
}
