from tortoise import fields, models


class Device(models.Model):
    id = fields.IntField(primary_key=True)
    owner = fields.ForeignKeyField(
        "models.User", related_name="devices", on_delete=fields.CASCADE
    )
    name = fields.CharField(max_length=255)
    is_online = fields.BooleanField(default=False)
    offline_timeout = fields.IntField(default=15)
    alerts_enabled = fields.BooleanField(default=True)
    email_notifications = fields.BooleanField(default=True)
    auto_update_firmware = fields.BooleanField(default=False)
    last_seen = fields.DatetimeField(null=True)
    created_at = fields.DatetimeField(auto_now_add=True)

    sensors: fields.ReverseRelation["Sensor"]

    class Meta:
        table = "devices"
