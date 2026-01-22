interface AdminDevicePageProps {
    params: Promise<{ deviceId: string }>;
}

export default async function AdminDevicePage({ params }: AdminDevicePageProps) {
    const { deviceId } = await params;
    return (
        <div>
            <h1>Admin - Device: {deviceId}</h1>
            <p>Not implemented</p>
        </div>
    );
}
