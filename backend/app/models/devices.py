from tortoise import fields, models


class Device(models.Model):
    id = fields.IntField(primary_key=True)
    name = fields.CharField(max_length=100)
    location = fields.CharField(max_length=255, default="")
    is_online = fields.BooleanField(default=False)
    last_seen = fields.DatetimeField(null=True)
    owner = fields.ForeignKeyField(
        "models.User", related_name="devices", on_delete=fields.CASCADE
    )
    created_at = fields.DatetimeField(auto_now_add=True)
    alerts_enabled = fields.BooleanField(default=True)
    email_notifications = fields.BooleanField(default=True)
    auto_update_firmware = fields.BooleanField(default=False)

    sensors: fields.ReverseRelation["Sensor"]

    class Meta:
        table = "devices"
