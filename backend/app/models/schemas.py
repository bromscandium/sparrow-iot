from tortoise.contrib.pydantic import pydantic_model_creator
from .models import User, Device, Sensor, Notification

User_Pydantic = pydantic_model_creator(User, name="User")
UserIn_Pydantic = pydantic_model_creator(User, name="UserIn", exclude_readonly=True)

Device_Pydantic = pydantic_model_creator(Device, name="Device")
DeviceIn_Pydantic = pydantic_model_creator(Device, name="DeviceIn", exclude_readonly=True)

Sensor_Pydantic = pydantic_model_creator(Sensor, name="Sensor")
SensorIn_Pydantic = pydantic_model_creator(Sensor, name="SensorIn", exclude_readonly=True)

Notification_Pydantic = pydantic_model_creator(Notification, name="Notification")
