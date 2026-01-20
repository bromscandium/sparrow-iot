from passlib.context import CryptContext
from tortoise import fields, models
from tortoise.contrib.pydantic import pydantic_model_creator
from passlib.hash import bcrypt

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class User(models.Model):
    id = fields.IntField(pk=True)
    email = fields.CharField(max_length=255, unique=True)
    password_hash = fields.CharField(max_length=128)
    is_active = fields.BooleanField(default=True)
    role = fields.CharField(max_length=10, default="user")  # user/admin
    devices: fields.ReverseRelation["Device"]

    def set_password(self, password: str):
        self.password_hash = pwd_context.hash(password)

    def verify_password(self, password: str) -> bool:
        return pwd_context.verify(password, self.password_hash)


class Device(models.Model):
    id = fields.IntField(pk=True)
    name = fields.CharField(max_length=100)
    owner: fields.ForeignKeyRelation[User] = fields.ForeignKeyField(
        "models.User", related_name="devices", on_delete=fields.CASCADE
    )
    sensors: fields.ReverseRelation["Sensor"]
    created_at = fields.DatetimeField(auto_now_add=True)


class Sensor(models.Model):
    id = fields.IntField(pk=True)
    name = fields.CharField(max_length=100)
    device: fields.ForeignKeyRelation[Device] = fields.ForeignKeyField(
        "models.Device", related_name="sensors", on_delete=fields.CASCADE
    )
    last_value = fields.FloatField(null=True)
    last_updated = fields.DatetimeField(null=True)
    threshold_min = fields.FloatField(null=True)
    threshold_max = fields.FloatField(null=True)


class Notification(models.Model):
    id = fields.IntField(pk=True)
    user: fields.ForeignKeyRelation[User] = fields.ForeignKeyField(
        "models.User", related_name="notifications", on_delete=fields.CASCADE
    )
    message = fields.TextField()
    created_at = fields.DatetimeField(auto_now_add=True)
    is_read = fields.BooleanField(default=False)


class SensorReading(models.Model):
    id = fields.IntField(pk=True)

    sensor: fields.ForeignKeyRelation[Sensor] = fields.ForeignKeyField(
        "models.Sensor",
        related_name="readings",
        on_delete=fields.CASCADE
    )

    value = fields.FloatField()
    raw_payload = fields.TextField(null=True)
    created_at = fields.DatetimeField(auto_now_add=True)

    class Meta:
        table = "sensor_readings"