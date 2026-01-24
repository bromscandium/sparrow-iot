from tortoise import fields, models


class Sensor(models.Model):
    id = fields.IntField(primary_key=True)
    device = fields.ForeignKeyField(
        "models.Device", related_name="sensors", on_delete=fields.CASCADE
    )
    name = fields.CharField(max_length=100, default="")
    type = fields.CharField(max_length=50, default="unknown")
    unit = fields.CharField(max_length=20, default="")
    current_value = fields.FloatField(null=True)
    min_value = fields.FloatField(null=True)
    max_value = fields.FloatField(null=True)
    status = fields.CharField(max_length=20, default="normal")
    enabled = fields.BooleanField(default=True)
    last_updated = fields.DatetimeField(null=True)

    readings: fields.ReverseRelation["SensorReading"]

    class Meta:
        table = "sensors"
        indexes = [("device_id",), ("device_id", "type")]
